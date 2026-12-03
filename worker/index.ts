import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { INDIA_STATES_AND_UTS, INDIA_REGION_NAME_MAP, resolveGeoToUserLocation } from '../src/data/regions';

type Bindings = {
  DB: D1Database;
  AI?: { run: (model: string, input: Record<string, unknown>) => Promise<any> };
  GEMINI_API_KEY?: string;
  ADMIN_TOKEN?: string;
  TURNSTILE_SECRET?: string;
};

const app = new Hono<{ Bindings: Bindings }>();

app.use(
  '/api/*',
  cors({
    origin: '*',
    allowMethods: ['GET', 'POST', 'OPTIONS'],
    allowHeaders: ['Content-Type', 'X-Admin-Token', 'Authorization'],
  })
);

app.get('/', (c) =>
  c.json({
    name: 'CurioNest API Worker',
    frontend: 'https://curionest.github.io',
    health: '/api/health',
  })
);

// Lightweight in-memory rate limiter for write/AI endpoints
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string, bucket: string, limit = 15, windowMs = 60_000): boolean {
  const key = `${bucket}:${ip}`;
  const now = Date.now();
  const entry = rateBuckets.get(key);
  if (!entry || entry.resetAt < now) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= limit) return false;
  entry.count += 1;
  return true;
}

function isValidHttpUrl(raw?: string): boolean {
  if (!raw || !raw.trim()) return true;
  try {
    const parsed = new URL(raw.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

async function verifyTurnstileToken(token: string | undefined, ip: string, secret?: string): Promise<boolean> {
  if (!secret) return true; // Local test mode without Turnstile secret
  if (!token) return false;
  try {
    const resp = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret, response: token, remoteip: ip }),
    });
    const data = (await resp.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch {
    return false;
  }
}

app.use('/api/admin/*', async (c, next) => {
  const secret = c.env.ADMIN_TOKEN;
  if (!secret) {
    await next(); // Local open test mode when ADMIN_TOKEN is unset
    return;
  }
  const authHeader = c.req.header('Authorization') || '';
  const bearer = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  const headerToken = c.req.header('X-Admin-Token') || bearer;
  if (headerToken !== secret) {
    return c.json({ error: 'Unauthorized: valid admin token required.' }, 401);
  }
  await next();
});

function safeJsonParse<T>(raw: string | null | undefined, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72);
}

async function detectUserLocation(c: any) {
  const cf = (c.req.raw as any)?.cf || {};
  const explicitIp = (c.req.query('ip') || '').trim();
  const hostHeader = (c.req.header('host') || '').toLowerCase();
  const isLocalHost = hostHeader.includes('127.0.0.1') || hostHeader.includes('localhost');

  const cfCountry = (cf.country || c.req.header('cf-ipcountry') || '').trim();
  const cfRegionCode = (cf.regionCode || c.req.header('cf-region-code') || '').trim();
  const cfRegion = (cf.region || c.req.header('cf-region') || '').trim();
  const cfCity = (cf.city || c.req.header('cf-ipcity') || '').trim();
  const hasExplicitCfHeader = Boolean(c.req.header('cf-ipcountry') && (c.req.header('cf-region-code') || c.req.header('cf-region')));

  // In Cloudflare edge production (or explicit CF geo headers), raw.cf gives instant zero-latency location
  if (!explicitIp && (!isLocalHost || hasExplicitCfHeader) && cfCountry && cfCountry !== 'T1' && cfCountry !== 'XX') {
    return resolveGeoToUserLocation({
      countryCode: cfCountry,
      regionCode: cfRegionCode,
      regionName: cfRegion,
      city: cfCity,
      source: 'ip_cf',
    });
  }

  // On localhost / local wrangler dev (or explicit IP lookup), resolve public IP geo
  try {
    const validIpParam = /^[0-9a-fA-F:.]{3,45}$/.test(explicitIp) ? encodeURIComponent(explicitIp) : '';
    const geoResp = await fetch(
      `https://ipwho.is/${validIpParam}?fields=success,country_code,region_code,region,city`,
      { signal: AbortSignal.timeout(2500) }
    );
    if (geoResp.ok) {
      const geoData = (await geoResp.json()) as {
        success?: boolean;
        country_code?: string;
        region_code?: string;
        region?: string;
        city?: string;
      };
      if (geoData.success && geoData.country_code) {
        return resolveGeoToUserLocation({
          countryCode: geoData.country_code,
          regionCode: geoData.region_code,
          regionName: geoData.region,
          city: geoData.city,
          source: 'ip_lookup',
        });
      }
    }
  } catch {
    // Offline or blocked; fall back gracefully below
  }

  if (cfCountry) {
    return resolveGeoToUserLocation({
      countryCode: cfCountry,
      regionCode: cfRegionCode,
      regionName: cfRegion,
      city: cfCity,
      source: 'ip_cf',
    });
  }

  return resolveGeoToUserLocation({ countryCode: 'IN', source: 'fallback' });
}

function formatAndRankScholarships(
  rows: any[],
  opts: { country?: string; region?: string; preferredCategories?: string[] } = {}
) {
  const { country = '', region = '', preferredCategories = [] } = opts;
  return rows
    .map((s) => {
      const target_stages = safeJsonParse<string[]>(s.target_stages_json, []);
      const relevant_categories = safeJsonParse<string[]>(s.relevant_categories_json, []);
      let rank = 0;
      if (region && region !== 'ALL' && s.region_code === region) rank += 100;
      else if (country && country !== 'GLOBAL' && s.country_code === country) rank += 20;
      else if (s.country_code === 'GLOBAL') rank += 5;
      if (
        preferredCategories.length > 0 &&
        relevant_categories.some((cat) => cat !== 'ALL' && preferredCategories.includes(cat))
      ) {
        rank += 30;
      }
      return {
        ...s,
        funding_type: s.funding_type || 'govt',
        target_stages,
        relevant_categories,
        _rank: rank,
      };
    })
    .sort((a, b) => b._rank - a._rank || a.id - b.id)
    .map(({ _rank, ...rest }) => rest);
}

const COST_RANK: Record<string, number> = {
  free: 1,
  low_govt: 2,
  moderate: 3,
  high: 4,
};

const INTEREST_OPTIONS = [
  { id: 'security-puzzles', label: 'Breaking puzzles, cybersecurity & ethical hacking' },
  { id: 'nature-plants', label: 'Plants, wildlife, ecosystems & agriculture' },
  { id: 'lab-research', label: 'Science experiments, DNA & deep research' },
  { id: 'coding-building', label: 'Coding software, apps, websites & games' },
  { id: 'machines-hardware', label: 'Machines, electronics, drones & robotics' },
  { id: 'art-design', label: 'Drawing, UI/UX, 3D animation & product design' },
  { id: 'helping-health', label: 'Healthcare, mental health, therapy & nutrition' },
  { id: 'law-society', label: 'Law, justice, history & public policy' },
  { id: 'business-numbers', label: 'Finance, accounting, data & entrepreneurship' },
  { id: 'math-logic', label: 'Mathematics, cryptography & theoretical logic' },
  { id: 'storytelling-media', label: 'Writing, science communication, sound & film' },
  { id: 'environment', label: 'Climate science, clean energy & sustainability' },
  { id: 'self-taught-friendly', label: 'Self-taught / portfolio-first skills' },
  { id: 'science-discovery', label: 'Pure science discovery & space/oceans' },
  { id: 'sports-movement', label: 'Sports rehab, movement & human performance' },
  { id: 'problem-solving', label: 'Logical troubleshooting & systems thinking' },
];

app.get('/api/health', async (c) => {
  const [careers, paths, resources, scholarships, pending, stories] = await Promise.all([
    c.env.DB.prepare('SELECT COUNT(*) as cnt FROM careers').first<{ cnt: number }>(),
    c.env.DB.prepare('SELECT COUNT(*) as cnt FROM career_paths').first<{ cnt: number }>(),
    c.env.DB.prepare('SELECT COUNT(*) as cnt FROM study_resources').first<{ cnt: number }>(),
    c.env.DB.prepare('SELECT COUNT(*) as cnt FROM scholarships').first<{ cnt: number }>(),
    c.env.DB.prepare("SELECT COUNT(*) as cnt FROM submissions WHERE status = 'pending'").first<{ cnt: number }>(),
    c.env.DB.prepare("SELECT COUNT(*) as cnt FROM community_stories WHERE status = 'verified'").first<{ cnt: number }>(),
  ]);
  return c.json({
    ok: true,
    mode: c.env.ADMIN_TOKEN ? 'protected' : 'local-d1',
    authRequired: Boolean(c.env.ADMIN_TOKEN),
    turnstileEnabled: Boolean(c.env.TURNSTILE_SECRET),
    counts: {
      careers: careers?.cnt ?? 0,
      paths: paths?.cnt ?? 0,
      resources: resources?.cnt ?? 0,
      scholarships: scholarships?.cnt ?? 0,
      pendingSubmissions: pending?.cnt ?? 0,
      stories: stories?.cnt ?? 0,
    },
  });
});

app.get('/api/geo', async (c) => {
  const location = await detectUserLocation(c);
  return c.json({ location });
});

app.get('/api/meta', async (c) => {
  const [categoriesRes, statsRes, resCount, schCount, storyCount, detectedLocation] = await Promise.all([
    c.env.DB.prepare(
      'SELECT category, COUNT(*) as count, SUM(is_niche) as niche_count FROM careers GROUP BY category ORDER BY count DESC'
    ).all(),
    c.env.DB.prepare(
      'SELECT COUNT(*) as total, SUM(is_niche) as niche, SUM(remote_friendly) as remote FROM careers'
    ).first<{ total: number; niche: number; remote: number }>(),
    c.env.DB.prepare('SELECT COUNT(*) as cnt FROM study_resources').first<{ cnt: number }>(),
    c.env.DB.prepare('SELECT COUNT(*) as cnt FROM scholarships').first<{ cnt: number }>(),
    c.env.DB.prepare("SELECT COUNT(*) as cnt FROM community_stories WHERE status = 'verified'").first<{ cnt: number }>(),
    detectUserLocation(c),
  ]);

  return c.json({
    categories: categoriesRes.results ?? [],
    interests: INTEREST_OPTIONS,
    detectedLocation,
    stats: {
      totalCareers: statsRes?.total ?? 0,
      nicheCareers: statsRes?.niche ?? 0,
      remoteFriendly: statsRes?.remote ?? 0,
      freeResources: resCount?.cnt ?? 0,
      scholarships: schCount?.cnt ?? 0,
      stories: storyCount?.cnt ?? 0,
    },
    locations: [
      ...INDIA_STATES_AND_UTS.map((r) => ({
        country_code: 'IN',
        region_code: r.code,
        label: `India — ${r.name}`,
      })),
      { country_code: 'IN', region_code: 'ALL', label: 'India — Other States / National' },
      { country_code: 'GLOBAL', region_code: 'ALL', label: 'Global / Outside India' },
    ],
  });
});

app.get('/api/careers', async (c) => {
  const q = (c.req.query('q') || '').trim().toLowerCase();
  const category = (c.req.query('category') || '').trim();
  const interest = (c.req.query('interest') || '').trim();
  const nicheOnly = c.req.query('niche_only') === '1';
  const remoteOnly = c.req.query('remote_only') === '1';
  const costTier = (c.req.query('cost_tier') || '').trim();
  const routeType = (c.req.query('route_type') || '').trim();

  const [careersRows, pathsRows, resCounts] = await Promise.all([
    c.env.DB.prepare('SELECT * FROM careers ORDER BY is_niche DESC, id ASC').all<any>(),
    c.env.DB.prepare('SELECT * FROM career_paths').all<any>(),
    c.env.DB.prepare('SELECT career_id, COUNT(*) as cnt FROM study_resources GROUP BY career_id').all<any>(),
  ]);

  const pathsByCareer = new Map<number, any[]>();
  for (const p of pathsRows.results ?? []) {
    const arr = pathsByCareer.get(p.career_id) ?? [];
    arr.push(p);
    pathsByCareer.set(p.career_id, arr);
  }

  const resCountMap = new Map<number, number>();
  for (const r of resCounts.results ?? []) {
    resCountMap.set(r.career_id, r.cnt);
  }

  const formatted = (careersRows.results ?? [])
    .map((row) => {
      const tags = safeJsonParse<string[]>(row.interest_tags_json, []);
      const paths = pathsByCareer.get(row.id) ?? [];
      const minDuration = paths.length ? Math.min(...paths.map((p) => p.duration_months)) : 0;
      const costTiers = [...new Set(paths.map((p) => p.cost_tier))];
      const routeTypes = [...new Set(paths.map((p) => p.route_type))];
      return {
        id: row.id,
        slug: row.slug,
        title: row.title,
        category: row.category,
        is_niche: Boolean(row.is_niche),
        remote_friendly: Boolean(row.remote_friendly),
        earn_while_learn: Boolean(row.earn_while_learn),
        likes_count: Number(row.likes_count ?? 0),
        summary: row.summary,
        interest_tags: tags,
        try_it_week: row.try_it_week,
        status: row.status,
        translations: safeJsonParse<Record<string, any>>(row.translations_json, {}),
        min_duration_months: minDuration,
        cost_tiers: costTiers,
        route_types: routeTypes,
        resource_count: resCountMap.get(row.id) ?? 0,
        paths_preview: paths.map((p) => ({
          country_code: p.country_code,
          region_code: p.region_code,
          entry_stage: p.entry_stage,
          route_type: p.route_type,
          duration_months: p.duration_months,
          cost_tier: p.cost_tier,
          fee_estimate_local: p.fee_estimate_local,
        })),
      };
    })
    .filter((item) => {
      if (category && item.category !== category) return false;
      if (nicheOnly && !item.is_niche) return false;
      if (remoteOnly && !item.remote_friendly) return false;
      if (interest && !item.interest_tags.includes(interest)) return false;
      if (costTier && !item.cost_tiers.includes(costTier)) return false;
      if (routeType && !item.route_types.includes(routeType)) return false;
      if (q) {
        const hay = `${item.title} ${item.category} ${item.summary} ${item.interest_tags.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

  return c.json({ careers: formatted, total: formatted.length });
});

app.post('/api/match', async (c) => {
  const body = await c.req.json<{
    country?: string;
    region?: string;
    stage?: string;
    interests?: string[];
    style?: string;
    budget?: string;
  }>();

  const country = body.country || 'IN';
  const region = body.region || 'IN-WB';
  const stage = body.stage || 'after_10th';
  const interests = Array.isArray(body.interests) ? body.interests : [];
  const style = body.style || 'any';
  const budget = body.budget || 'any';

  const [careersRows, pathsRows, resourcesRows, scholarshipsRows] = await Promise.all([
    c.env.DB.prepare('SELECT * FROM careers').all<any>(),
    c.env.DB.prepare('SELECT * FROM career_paths').all<any>(),
    c.env.DB.prepare('SELECT career_id, COUNT(*) as cnt FROM study_resources GROUP BY career_id').all<any>(),
    c.env.DB.prepare('SELECT * FROM scholarships').all<any>(),
  ]);

  const pathsByCareer = new Map<number, any[]>();
  for (const p of pathsRows.results ?? []) {
    const arr = pathsByCareer.get(p.career_id) ?? [];
    arr.push(p);
    pathsByCareer.set(p.career_id, arr);
  }

  const resCountMap = new Map<number, number>();
  for (const r of resourcesRows.results ?? []) {
    resCountMap.set(r.career_id, r.cnt);
  }

  const budgetMaxRank = budget === 'free' ? 1 : budget === 'low_govt' ? 2 : budget === 'moderate' ? 3 : 4;

  const ranked = (careersRows.results ?? []).map((row) => {
    const tags = safeJsonParse<string[]>(row.interest_tags_json, []);
    const paths = pathsByCareer.get(row.id) ?? [];

    let score = 10; // Base score
    const reasons: string[] = [];

    // 1. Interest matching
    const matchedInterests = interests.filter((tag) => tags.includes(tag));
    if (matchedInterests.length > 0) {
      score += matchedInterests.length * 30;
      reasons.push(`Matches ${matchedInterests.length} of your curiosity areas`);
    }

    // 2. Score each path for region + stage + style + budget
    let bestPath: any = paths[0] ?? null;
    let bestPathScore = -1;

    for (const p of paths) {
      let ps = 0;
      if (p.country_code === country && p.region_code === region) ps += 25;
      else if (p.country_code === country) ps += 18;
      else if (p.country_code === 'GLOBAL') ps += 12;

      if (p.entry_stage === stage || p.entry_stage === 'any') ps += 15;
      if (style === 'any' || p.route_type === style) ps += 15;

      const pRank = COST_RANK[p.cost_tier] ?? 3;
      if (pRank <= budgetMaxRank) ps += 15;

      if (ps > bestPathScore) {
        bestPathScore = ps;
        bestPath = p;
      }
    }

    score += bestPathScore;

    if (bestPath) {
      if (style !== 'any' && bestPath.route_type === style) {
        reasons.push(`Offers your preferred "${style.replace('_', ' ')}" route`);
      }
      if ((COST_RANK[bestPath.cost_tier] ?? 3) <= budgetMaxRank) {
        reasons.push(`Fits your budget (${bestPath.fee_estimate_local})`);
      }
    }
    if (row.is_niche) {
      reasons.push('Beyond-conventional / specialized career path');
    }

    return {
      id: row.id,
      slug: row.slug,
      title: row.title,
      category: row.category,
      is_niche: Boolean(row.is_niche),
      remote_friendly: Boolean(row.remote_friendly),
      earn_while_learn: Boolean(row.earn_while_learn),
      likes_count: Number(row.likes_count ?? 0),
      summary: row.summary,
      interest_tags: tags,
      try_it_week: row.try_it_week,
      status: row.status,
      translations: safeJsonParse<Record<string, any>>(row.translations_json, {}),
      score,
      reasons,
      resource_count: resCountMap.get(row.id) ?? 0,
      best_path: bestPath
        ? {
            ...bestPath,
            steps: safeJsonParse<string[]>(bestPath.steps_json, []),
          }
        : null,
    };
  });

  ranked.sort((a, b) => b.score - a.score);

  const topCategories = Array.from(new Set(ranked.slice(0, 8).map((m) => m.category)));
  const matchedScholarshipRows = (scholarshipsRows.results ?? []).filter((s) => {
    const countryMatch = s.country_code === country || s.country_code === 'GLOBAL';
    const regionMatch = s.region_code === 'ALL' || s.region_code === region;
    const stages = safeJsonParse<string[]>(s.target_stages_json, []);
    const stageMatch = stages.includes(stage) || stages.includes('any');
    return countryMatch && regionMatch && stageMatch;
  });
  const matchedScholarships = formatAndRankScholarships(matchedScholarshipRows, {
    country,
    region,
    preferredCategories: topCategories,
  }).slice(0, 16);

  return c.json({
    matches: ranked.slice(0, 12),
    all_count: ranked.length,
    scholarships: matchedScholarships,
  });
});

app.get('/api/careers/:slug', async (c) => {
  const slug = c.req.param('slug');
  const country = c.req.query('country') || 'IN';
  const region = c.req.query('region') || 'IN-WB';

  const career = await c.env.DB.prepare('SELECT * FROM careers WHERE slug = ?').bind(slug).first<any>();
  if (!career) {
    return c.json({ error: 'Career not found' }, 404);
  }

  const [pathsRes, resourcesRes, storiesRes, scholarshipsRes] = await Promise.all([
    c.env.DB.prepare('SELECT * FROM career_paths WHERE career_id = ?').bind(career.id).all<any>(),
    c.env.DB.prepare('SELECT * FROM study_resources WHERE career_id = ? ORDER BY stage_label ASC').bind(career.id).all<any>(),
    c.env.DB.prepare("SELECT * FROM community_stories WHERE career_id = ? AND status = 'verified' ORDER BY id DESC").bind(career.id).all<any>(),
    c.env.DB.prepare('SELECT * FROM scholarships').all<any>(),
  ]);

  const paths = (pathsRes.results ?? [])
    .map((p) => ({
      ...p,
      steps: safeJsonParse<string[]>(p.steps_json, []),
      relevance:
        p.country_code === country && p.region_code === region
          ? 3
          : p.country_code === country
            ? 2
            : 1,
    }))
    .sort((a, b) => b.relevance - a.relevance);

  const relevantScholarshipRows = (scholarshipsRes.results ?? []).filter((s) => {
    const cats = safeJsonParse<string[]>(s.relevant_categories_json, []);
    const catOk = cats.includes('ALL') || cats.includes(career.category);
    const locOk = s.country_code === 'GLOBAL' || (s.country_code === country && (s.region_code === 'ALL' || s.region_code === region));
    return catOk && locOk;
  });
  const relevantScholarships = formatAndRankScholarships(relevantScholarshipRows, {
    country,
    region,
    preferredCategories: [career.category],
  }).slice(0, 12);

  return c.json({
    career: {
      id: career.id,
      slug: career.slug,
      title: career.title,
      category: career.category,
      is_niche: Boolean(career.is_niche),
      remote_friendly: Boolean(career.remote_friendly),
      earn_while_learn: Boolean(career.earn_while_learn),
      likes_count: Number(career.likes_count ?? 0),
      summary: career.summary,
      daily_reality: career.daily_reality,
      myths_vs_facts: safeJsonParse<Array<{ myth: string; fact: string }>>(career.myths_vs_facts_json, []),
      interest_tags: safeJsonParse<string[]>(career.interest_tags_json, []),
      try_it_week: career.try_it_week,
      status: career.status,
      translations: safeJsonParse<Record<string, any>>(career.translations_json, {}),
    },
    paths,
    resources: resourcesRes.results ?? [],
    scholarships: relevantScholarships,
    stories: storiesRes.results ?? [],
  });
});

app.get('/api/scholarships', async (c) => {
  const country = (c.req.query('country') || '').trim();
  const region = (c.req.query('region') || '').trim();
  const stage = (c.req.query('stage') || '').trim();
  const fundingType = (c.req.query('funding_type') || '').trim();
  const exactRegion = c.req.query('exact_region') === '1';
  const q = (c.req.query('q') || '').trim().toLowerCase();

  const rows = await c.env.DB.prepare('SELECT * FROM scholarships ORDER BY id ASC').all<any>();
  const formatted = formatAndRankScholarships(rows.results ?? [], {
    country: country || 'IN',
    region: region || 'ALL',
  });

  const filtered = formatted.filter((s) => {
    if (exactRegion) {
      if (region && region !== 'ALL') {
        if (s.region_code !== region) return false;
      } else if (country) {
        if (s.country_code !== country) return false;
        if (country === 'IN' && s.region_code !== 'ALL') return false;
      }
    } else {
      if (country && s.country_code !== country && s.country_code !== 'GLOBAL') return false;
      if (region && region !== 'ALL' && s.region_code !== 'ALL' && s.region_code !== region) return false;
    }
    if (fundingType && s.funding_type !== fundingType) return false;
    if (stage && !s.target_stages.includes(stage) && !s.target_stages.includes('any')) return false;
    if (q) {
      const regionName = INDIA_REGION_NAME_MAP[s.region_code] || '';
      const hay = `${s.name} ${s.eligible_groups} ${s.benefit_summary} ${s.region_code} ${regionName} ${s.country_code} ${s.funding_type} ${s.funding_type === 'non_govt' ? 'non-govt private csr foundation ngo' : 'govt government state central'}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const govtCount = filtered.filter((s) => s.funding_type !== 'non_govt').length;
  const nonGovtCount = filtered.filter((s) => s.funding_type === 'non_govt').length;

  return c.json({ scholarships: filtered, total: filtered.length, govtCount, nonGovtCount });
});

app.post('/api/careers/:slug/like', async (c) => {
  const slug = c.req.param('slug');
  const body = await c.req.json<{ delta?: number }>().catch(() => ({ delta: 1 }));
  const delta = body.delta === -1 ? -1 : 1;

  await c.env.DB.prepare(
    'UPDATE careers SET likes_count = MAX(0, COALESCE(likes_count, 0) + ?) WHERE slug = ?'
  )
    .bind(delta, slug)
    .run();

  const updated = await c.env.DB.prepare('SELECT slug, likes_count FROM careers WHERE slug = ?')
    .bind(slug)
    .first<{ slug: string; likes_count: number }>();

  if (!updated) return c.json({ error: 'Career not found' }, 404);
  return c.json(updated);
});

app.get('/api/stories', async (c) => {
  const slug = (c.req.query('career_slug') || '').trim();
  const sql = slug
    ? `SELECT cs.*, c.slug as career_slug, c.title as career_title, c.category as career_category
       FROM community_stories cs
       JOIN careers c ON c.id = cs.career_id
       WHERE cs.status = 'verified' AND c.slug = ?
       ORDER BY cs.likes_count DESC, cs.id DESC`
    : `SELECT cs.*, c.slug as career_slug, c.title as career_title, c.category as career_category
       FROM community_stories cs
       JOIN careers c ON c.id = cs.career_id
       WHERE cs.status = 'verified'
       ORDER BY cs.likes_count DESC, cs.id DESC`;

  const rows = slug
    ? await c.env.DB.prepare(sql).bind(slug).all<any>()
    : await c.env.DB.prepare(sql).all<any>();

  return c.json({ stories: rows.results ?? [] });
});

app.post('/api/stories', async (c) => {
  const ip = c.req.header('CF-Connecting-IP') || 'local';
  if (!checkRateLimit(ip, 'stories', 10, 60_000)) {
    return c.json({ error: 'Too many submissions. Please wait a minute.' }, 429);
  }

  const body = await c.req.json<{
    career_slug?: string;
    author_name?: string;
    author_location?: string;
    institution?: string;
    is_educator?: boolean;
    background?: string;
    story?: string;
    advice_for_10th?: string;
    turnstile_token?: string;
  }>();

  if (!(await verifyTurnstileToken(body.turnstile_token, ip, c.env.TURNSTILE_SECRET))) {
    return c.json({ error: 'Bot check failed.' }, 403);
  }

  if (!body.story || !body.story.trim() || body.story.trim().length < 10) {
    return c.json({ error: 'Please write at least 10 characters for your story.' }, 400);
  }

  let career = body.career_slug
    ? await c.env.DB.prepare('SELECT id, slug, title, category FROM careers WHERE slug = ?')
        .bind(body.career_slug)
        .first<any>()
    : null;

  if (!career) {
    career = await c.env.DB.prepare('SELECT id, slug, title, category FROM careers ORDER BY id ASC LIMIT 1').first<any>();
  }

  if (!career) {
    return c.json({ error: 'No career available to attach story.' }, 400);
  }

  const res = await c.env.DB.prepare(
    `INSERT INTO community_stories (career_id, author_name, author_location, institution, is_educator, background, story, advice_for_10th, likes_count, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, 'verified')`
  )
    .bind(
      career.id,
      (body.author_name || 'Student / Mentor').trim().slice(0, 80),
      (body.author_location || 'Global').trim().slice(0, 80),
      (body.institution || '').trim().slice(0, 120),
      body.is_educator ? 1 : 0,
      (body.background || 'Community Contributor').trim().slice(0, 120),
      body.story.trim().slice(0, 1500),
      (body.advice_for_10th || 'Stay curious and keep exploring!').trim().slice(0, 300)
    )
    .run();

  const created = await c.env.DB.prepare(
    `SELECT cs.*, c.slug as career_slug, c.title as career_title, c.category as career_category
     FROM community_stories cs JOIN careers c ON c.id = cs.career_id WHERE cs.id = ?`
  )
    .bind(res.meta?.last_row_id)
    .first<any>();

  return c.json({ ok: true, story: created });
});

app.post('/api/stories/:id/like', async (c) => {
  const id = Number(c.req.param('id'));
  const body = await c.req.json<{ delta?: number }>().catch(() => ({ delta: 1 }));
  const delta = body.delta === -1 ? -1 : 1;

  await c.env.DB.prepare(
    'UPDATE community_stories SET likes_count = MAX(0, COALESCE(likes_count, 0) + ?) WHERE id = ?'
  )
    .bind(delta, id)
    .run();

  const updated = await c.env.DB.prepare('SELECT id, likes_count FROM community_stories WHERE id = ?')
    .bind(id)
    .first<{ id: number; likes_count: number }>();

  if (!updated) return c.json({ error: 'Story not found' }, 404);
  return c.json(updated);
});

async function synthesizeCareerDraft(
  title: string,
  country: string,
  region: string,
  notes: string,
  env: Bindings
) {
  const cleanTitle = title.trim();
  const prompt = `Create a concise JSON career guide for a student after Class 10 / High School wanting to become "${cleanTitle}" (Location focus: ${country}/${region}). Notes: ${notes || 'None'}. Return ONLY valid JSON with keys: category, summary, daily_reality, try_it_week, myths_vs_facts (array of {myth, fact}), interest_tags (array), regional_route ({route_title, steps (array), syllabus_focus, duration_months, cost_tier, fee_estimate_local}), global_route ({route_title, steps (array), syllabus_focus, duration_months, cost_tier, fee_estimate_local}), free_resources (array of {stage_label, title, provider, url, resource_type} using ONLY verified free platforms like ncert.nic.in, swayam.gov.in, nptel.ac.in, khanacademy.org, ocw.mit.edu, freecodecamp.org, ndl.iitkgp.ac.in).`;

  // 1. Try Gemini API first when GEMINI_API_KEY secret / .dev.vars is configured
  if (env.GEMINI_API_KEY) {
    for (const model of ['gemini-2.5-flash', 'gemini-2.0-flash']) {
      try {
        const gResp = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${env.GEMINI_API_KEY}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: { responseMimeType: 'application/json' },
            }),
          }
        );
        if (gResp.ok) {
          const gJson: any = await gResp.json();
          const text = gJson?.candidates?.[0]?.content?.parts?.[0]?.text || '';
          const jsonMatch = text.match(/\{[\s\S]*\}/);
          if (jsonMatch) {
            return { draft: JSON.parse(jsonMatch[0]), engine: `gemini (${model})` };
          }
        }
      } catch {
        // Try fallback model or engine below
      }
    }
  }

  // 2. Fallback to Cloudflare Workers AI if bound
  if (env.AI) {
    try {
      const aiResp = await env.AI.run('@cf/meta/llama-3.1-8b-instruct', {
        messages: [
          { role: 'system', content: 'You are an unbiased global career counselor. Return strict JSON only.' },
          { role: 'user', content: prompt },
        ],
      });
      const text = typeof aiResp?.response === 'string' ? aiResp.response : '';
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return { draft: JSON.parse(jsonMatch[0]), engine: 'cloudflare-workers-ai' };
      }
    } catch {
      // Fall through to local structured synthesizer
    }
  }

  // 3. Offline / Zero-Key Structured Local Draft Synthesizer (so local testing works immediately!)
  const lower = cleanTitle.toLowerCase();
  const isTech = /hack|cyber|code|ai|data|dev|game|cloud|robot|tech|software/.test(lower);
  const isSci = /bio|botany|chem|phys|astro|marine|science|research|ecolog|genet|forensic/.test(lower);
  const isDesign = /design|art|animat|film|music|audio|writ|ux|ui/.test(lower);

  const category = isTech
    ? 'Cyber & Tech'
    : isSci
      ? 'Pure Science & Research'
      : isDesign
        ? 'Creative & Design'
        : 'Law, Policy & Society';

  const interest_tags = isTech
    ? ['coding-building', 'problem-solving', 'self-taught-friendly']
    : isSci
      ? ['lab-research', 'science-discovery', 'nature-plants']
      : isDesign
        ? ['art-design', 'storytelling-media', 'self-taught-friendly']
        : ['problem-solving', 'law-society'];

  const free_resources = isTech
    ? [
        {
          stage_label: '1. Foundations',
          title: `CS50 & Free Coding Foundations for ${cleanTitle}`,
          provider: 'Harvard CS50 / freeCodeCamp',
          url: 'https://cs50.harvard.edu',
          resource_type: 'course',
        },
        {
          stage_label: '2. Core Syllabus',
          title: `NPTEL / SWAYAM ${cleanTitle} Lectures`,
          provider: 'NPTEL (IITs)',
          url: 'https://nptel.ac.in',
          resource_type: 'course',
        },
      ]
    : isSci
      ? [
          {
            stage_label: '1. Foundations',
            title: 'NCERT Science & Research Foundations (Free PDFs)',
            provider: 'NCERT e-Pathshala',
            url: 'https://epathshala.ncert.gov.in',
            resource_type: 'textbook',
          },
          {
            stage_label: '2. Core Syllabus',
            title: `SWAYAM & NDLI Open Research Archive for ${cleanTitle}`,
            provider: 'NDLI / SWAYAM',
            url: 'https://ndl.iitkgp.ac.in',
            resource_type: 'archive',
          },
        ]
      : [
          {
            stage_label: '1. Foundations',
            title: `Khan Academy & OpenStax Core Concepts for ${cleanTitle}`,
            provider: 'Khan Academy / OpenStax',
            url: 'https://www.khanacademy.org',
            resource_type: 'course',
          },
          {
            stage_label: '2. Core Syllabus',
            title: `SWAYAM Free Curriculum for ${cleanTitle}`,
            provider: 'SWAYAM (Ministry of Education)',
            url: 'https://swayam.gov.in',
            resource_type: 'course',
          },
        ];

  return {
    engine: 'local-structured-draft',
    draft: {
      category,
      summary: `AI-assisted career draft for ${cleanTitle}. Explores how a student after Class 10/12 can enter ${cleanTitle} via affordable degrees, skill-first portfolios, or research pathways.`,
      daily_reality: `Working in ${cleanTitle} combines domain study, hands-on projects or lab/field work, continuous learning, and documenting outcomes for real-world impact.`,
      try_it_week: `Spend 2 hours this week exploring a free beginner module on SWAYAM, Khan Academy, or MIT OpenCourseWare related to ${cleanTitle}, and write down 3 real problems professionals in this field solve.`,
      myths_vs_facts: [
        {
          myth: `You need expensive private coaching or an elite brand college to start ${cleanTitle}.`,
          fact: 'Strong NCERT/core fundamentals, verified open educational resources, and practical projects let motivated students start at minimal cost.',
        },
      ],
      interest_tags,
      regional_route: {
        route_title: `${country}/${region} Affordable Degree + Free OER Route`,
        steps: [
          `After Class 10: Pick the foundational Class 11–12 stream or Polytechnic/Diploma aligned with ${cleanTitle}.`,
          'Use free NCERT, DIKSHA, SWAYAM, and NPTEL resources to master the core syllabus without paid coaching.',
          `Pursue an accredited Government University/Institute degree or hands-on portfolio alongside ${country}/${region} scholarships.`,
          'Complete real internships, research assistantships, or open projects before graduating.',
        ],
        syllabus_focus: `Core Class 11–12 fundamentals + specialized undergraduate/vocational skills for ${cleanTitle}.`,
        duration_months: 48,
        cost_tier: 'low_govt',
        fee_estimate_local: '₹5,000 – ₹35,000/yr at Govt Institutes (or ₹0 self-paced start)',
      },
      global_route: {
        route_title: `Global Self-Paced & Open University Route for ${cleanTitle}`,
        steps: [
          'Build foundational knowledge using free open courseware (MIT OCW, Khan Academy, OpenStax).',
          'Create 2–3 verifiable public projects, lab notes, or case studies.',
          'Apply for accredited degrees, apprenticeships, or global scholarships.',
        ],
        syllabus_focus: `International fundamentals & applied portfolio for ${cleanTitle}.`,
        duration_months: 36,
        cost_tier: 'free',
        fee_estimate_local: '$0 for open study materials (degree costs vary by country)',
      },
      free_resources,
    },
  };
}

app.post('/api/ai/draft-career', async (c) => {
  const ip = c.req.header('CF-Connecting-IP') || 'local';
  if (!checkRateLimit(ip, 'ai-draft', 8, 60_000)) {
    return c.json({ error: 'Rate limit reached for AI drafts. Please wait 1 minute.' }, 429);
  }

  const body = await c.req.json<{
    title?: string;
    country?: string;
    region?: string;
    notes?: string;
    contributor_name?: string;
    turnstile_token?: string;
  }>();

  if (!(await verifyTurnstileToken(body.turnstile_token, ip, c.env.TURNSTILE_SECRET))) {
    return c.json({ error: 'Bot verification failed.' }, 403);
  }

  const title = (body.title || '').trim();
  if (!title || title.length < 2) {
    return c.json({ error: 'Please provide a career name (at least 2 characters).' }, 400);
  }

  const slug = slugify(title);
  const existing = await c.env.DB.prepare('SELECT slug, title FROM careers WHERE slug = ?').bind(slug).first<any>();
  if (existing) {
    return c.json({ already_exists: true, career: existing });
  }

  const country = body.country || 'IN';
  const region = body.region || 'IN-WB';
  const { draft, engine } = await synthesizeCareerDraft(title, country, region, body.notes || '', c.env);

  const payload = {
    slug,
    title,
    country_code: country,
    region_code: region,
    ...draft,
  };

  const insertRes = await c.env.DB.prepare(
    `INSERT INTO submissions (submission_type, target_slug, title, country_code, region_code, payload_json, source_url, contributor_name, status)
     VALUES ('ai_draft', ?, ?, ?, ?, ?, ?, ?, 'pending')`
  )
    .bind(
      slug,
      title,
      country,
      region,
      JSON.stringify(payload),
      draft.free_resources?.[0]?.url || 'https://swayam.gov.in',
      body.contributor_name || 'AI CurioNest Assistant'
    )
    .run();

  return c.json({
    ok: true,
    engine,
    submission_id: insertRes.meta?.last_row_id,
    draft: payload,
  });
});

app.post('/api/submissions', async (c) => {
  const ip = c.req.header('CF-Connecting-IP') || 'local';
  if (!checkRateLimit(ip, 'submissions', 12, 60_000)) {
    return c.json({ error: 'Too many submissions. Please wait a minute.' }, 429);
  }

  const body = await c.req.json<{
    submission_type: string;
    target_slug?: string;
    title: string;
    country_code?: string;
    region_code?: string;
    payload: Record<string, unknown>;
    source_url?: string;
    contributor_name?: string;
    turnstile_token?: string;
  }>();

  if (!(await verifyTurnstileToken(body.turnstile_token, ip, c.env.TURNSTILE_SECRET))) {
    return c.json({ error: 'Bot verification failed.' }, 403);
  }

  if (!body.submission_type || !body.title) {
    return c.json({ error: 'submission_type and title are required' }, 400);
  }

  if (!isValidHttpUrl(body.source_url)) {
    return c.json({ error: 'source_url must start with https:// or http://' }, 400);
  }

  const res = await c.env.DB.prepare(
    `INSERT INTO submissions (submission_type, target_slug, title, country_code, region_code, payload_json, source_url, contributor_name, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pending')`
  )
    .bind(
      body.submission_type,
      body.target_slug || slugify(body.title),
      body.title.trim(),
      body.country_code || 'GLOBAL',
      body.region_code || 'ALL',
      JSON.stringify(body.payload || {}),
      body.source_url || '',
      body.contributor_name || 'Community Volunteer'
    )
    .run();

  return c.json({ ok: true, id: res.meta?.last_row_id });
});

app.get('/api/admin/submissions', async (c) => {
  const status = c.req.query('status') || '';
  const query = status
    ? c.env.DB.prepare('SELECT * FROM submissions WHERE status = ? ORDER BY id DESC').bind(status)
    : c.env.DB.prepare('SELECT * FROM submissions ORDER BY id DESC');
  const rows = await query.all<any>();
  return c.json({
    submissions: (rows.results ?? []).map((r) => ({
      ...r,
      payload: safeJsonParse<Record<string, any>>(r.payload_json, {}),
    })),
  });
});

app.post('/api/admin/submissions/:id/review', async (c) => {
  const id = Number(c.req.param('id'));
  const body = await c.req.json<{ action: 'approve' | 'reject'; reviewer_note?: string }>();
  const sub = await c.env.DB.prepare('SELECT * FROM submissions WHERE id = ?').bind(id).first<any>();
  if (!sub) return c.json({ error: 'Submission not found' }, 404);

  if (body.action === 'reject') {
    await c.env.DB.prepare("UPDATE submissions SET status = 'rejected', reviewer_note = ? WHERE id = ?")
      .bind(body.reviewer_note || 'Rejected during review', id)
      .run();
    return c.json({ ok: true, status: 'rejected' });
  }

  const payload = safeJsonParse<Record<string, any>>(sub.payload_json, {});

  if (sub.submission_type === 'ai_draft' || sub.submission_type === 'new_career') {
    let slug = slugify(payload.slug || sub.title);
    const dup = await c.env.DB.prepare('SELECT id FROM careers WHERE slug = ?').bind(slug).first();
    if (dup) slug = `${slug}-${id}`;

    const cInsert = await c.env.DB.prepare(
      `INSERT INTO careers (slug, title, category, is_niche, summary, daily_reality, myths_vs_facts_json, interest_tags_json, try_it_week, remote_friendly, status)
       VALUES (?, ?, ?, 1, ?, ?, ?, ?, ?, 1, 'verified')`
    )
      .bind(
        slug,
        sub.title,
        payload.category || 'Pure Science & Research',
        payload.summary || 'Community-contributed career guide.',
        payload.daily_reality || 'Hands-on domain work and continuous learning.',
        JSON.stringify(payload.myths_vs_facts || []),
        JSON.stringify(payload.interest_tags || ['problem-solving']),
        payload.try_it_week || 'Explore free introductory materials listed below.'
      )
      .run();

    const careerId = cInsert.meta?.last_row_id;
    if (careerId) {
      if (payload.regional_route) {
        const r = payload.regional_route;
        await c.env.DB.prepare(
          `INSERT INTO career_paths (career_id, country_code, region_code, entry_stage, route_type, route_title, steps_json, syllabus_focus, duration_months, cost_tier, fee_estimate_local, source_url)
           VALUES (?, ?, ?, 'after_10th', 'degree', ?, ?, ?, ?, ?, ?, ?)`
        )
          .bind(
            careerId,
            sub.country_code || 'IN',
            sub.region_code || 'ALL',
            r.route_title || `${sub.country_code} Route`,
            JSON.stringify(r.steps || []),
            r.syllabus_focus || 'Core fundamentals',
            Number(r.duration_months) || 36,
            r.cost_tier || 'low_govt',
            r.fee_estimate_local || 'Varies by institute',
            sub.source_url || 'https://swayam.gov.in'
          )
          .run();
      }
      if (payload.global_route) {
        const g = payload.global_route;
        await c.env.DB.prepare(
          `INSERT INTO career_paths (career_id, country_code, region_code, entry_stage, route_type, route_title, steps_json, syllabus_focus, duration_months, cost_tier, fee_estimate_local, source_url)
           VALUES (?, 'GLOBAL', 'ALL', 'any', 'skill_first', ?, ?, ?, ?, ?, ?, ?)`
        )
          .bind(
            careerId,
            g.route_title || 'Global Route',
            JSON.stringify(g.steps || []),
            g.syllabus_focus || 'Open curriculum',
            Number(g.duration_months) || 24,
            g.cost_tier || 'free',
            g.fee_estimate_local || '$0 open resources',
            sub.source_url || 'https://ocw.mit.edu'
          )
          .run();
      }
      for (const res of payload.free_resources || []) {
        await c.env.DB.prepare(
          `INSERT INTO study_resources (career_id, stage_label, title, provider, url, resource_type, cost_type, language, is_link_healthy)
           VALUES (?, ?, ?, ?, ?, ?, '100% Free', 'English', 1)`
        )
          .bind(
            careerId,
            res.stage_label || '1. Foundations',
            res.title || 'Free Resource',
            res.provider || 'Open Education',
            res.url || 'https://swayam.gov.in',
            res.resource_type || 'course'
          )
          .run();
      }
    }
  } else if (sub.submission_type === 'scholarship') {
    await c.env.DB.prepare(
      `INSERT INTO scholarships (name, country_code, region_code, funding_type, target_stages_json, relevant_categories_json, eligible_groups, income_limit, benefit_summary, official_url, open_window, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'verified')`
    )
      .bind(
        sub.title,
        sub.country_code || 'IN',
        sub.region_code || 'ALL',
        payload.funding_type === 'non_govt' ? 'non_govt' : 'govt',
        JSON.stringify(payload.target_stages || ['after_10th', 'after_12th']),
        JSON.stringify(payload.relevant_categories || ['ALL']),
        payload.eligible_groups || 'Check official guidelines',
        payload.income_limit || 'Varies',
        payload.benefit_summary || 'Financial tuition/stipend support',
        sub.source_url || 'https://scholarships.gov.in',
        payload.open_window || 'Annual'
      )
      .run();
  } else if (sub.submission_type === 'story' && sub.target_slug) {
    const career = await c.env.DB.prepare('SELECT id FROM careers WHERE slug = ?')
      .bind(sub.target_slug)
      .first<{ id: number }>();
    if (career) {
      await c.env.DB.prepare(
        `INSERT INTO community_stories (career_id, author_name, author_location, background, story, advice_for_10th, status)
         VALUES (?, ?, ?, ?, ?, ?, 'verified')`
      )
        .bind(
          career.id,
          sub.contributor_name || 'Community Member',
          payload.author_location || sub.region_code || 'India',
          payload.background || 'Practitioner',
          payload.story || sub.title,
          payload.advice_for_10th || 'Stay curious and use free resources!'
        )
        .run();
    }
  }

  await c.env.DB.prepare("UPDATE submissions SET status = 'approved', reviewer_note = ? WHERE id = ?")
    .bind(body.reviewer_note || 'Approved into CurioNest', id)
    .run();

  return c.json({ ok: true, status: 'approved' });
});

export default app;
