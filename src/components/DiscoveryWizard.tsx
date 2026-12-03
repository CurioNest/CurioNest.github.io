import { useEffect, useState } from 'react';
import { INDIA_STATES_AND_UTS, toLocationKey } from '../data/regions';
import { apiUrl } from '../utils/api';
import {
  Sparkles,
  Clock,
  Wallet,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Heart,
  Flame,
  Bookmark,
  Scale,
} from 'lucide-react';
import type { CareerSummary, LanguageCode, Scholarship, UserLocation } from '../types';
import { UI_TEXT } from '../i18n';
import {
  translateCareerSummary,
  translateCareerTitle,
  translateCategory,
  translateInterest,
  translateRouteType,
  translateScholarshipBenefit,
  translateScholarshipName,
} from '../translations/contentI18n';
import { getCategoryStyle } from '../utils/categoryTheme';
import { CuriousLadybug, ExplorerBee, ScholarFox } from './Mascots';
import { ReadAloudButton } from './ReadAloudButton';
import { DocumentsChecklist } from './DocumentsChecklist';
import { SecondChanceGuide } from './SecondChanceGuide';
import { CostRoiCalculator } from './CostRoiCalculator';

interface Props {
  lang: LanguageCode;
  darkMode: boolean;
  userLocation: UserLocation;
  allCareers: CareerSummary[];
  interestsList: Array<{ id: string; label: string }>;
  likedCareers: Set<string>;
  savedCareers: Set<string>;
  compareSlugs: string[];
  onToggleLikeCareer: (slug: string) => void;
  onToggleSaveCareer: (slug: string) => void;
  onToggleCompare: (slug: string) => void;
  onOpenCareer: (slug: string, country: string, region: string) => void;
  onGoToStories: () => void;
  onFilterEarnWhileLearn: () => void;
}

const INTEREST_ICONS: Record<string, string> = {
  'security-puzzles': 'fa-solid fa-shield-halved',
  'nature-plants': 'fa-solid fa-seedling',
  'lab-research': 'fa-solid fa-flask',
  'coding-building': 'fa-solid fa-laptop-code',
  'machines-hardware': 'fa-solid fa-robot',
  'art-design': 'fa-solid fa-palette',
  'helping-health': 'fa-solid fa-heart-pulse',
  'law-society': 'fa-solid fa-scale-balanced',
  'business-numbers': 'fa-solid fa-chart-pie',
  'math-logic': 'fa-solid fa-square-root-variable',
  'storytelling-media': 'fa-solid fa-clapperboard',
  environment: 'fa-solid fa-earth-asia',
  'self-taught-friendly': 'fa-solid fa-bolt',
  'science-discovery': 'fa-solid fa-rocket',
  'sports-movement': 'fa-solid fa-person-running',
  'problem-solving': 'fa-solid fa-puzzle-piece',
};

export function DiscoveryWizard({
  lang,
  darkMode,
  userLocation,
  allCareers,
  interestsList,
  likedCareers,
  savedCareers,
  compareSlugs,
  onToggleLikeCareer,
  onToggleSaveCareer,
  onToggleCompare,
  onOpenCareer,
  onGoToStories,
  onFilterEarnWhileLearn,
}: Props) {
  const t = UI_TEXT[lang];
  const [locationKey, setLocationKey] = useState<string>(() => toLocationKey(userLocation.country, userLocation.region));

  useEffect(() => {
    setLocationKey(toLocationKey(userLocation.country, userLocation.region));
  }, [userLocation.country, userLocation.region]);
  const [stage, setStage] = useState<'after_10th' | 'after_12th' | 'any'>('after_10th');
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    'security-puzzles',
    'nature-plants',
  ]);
  const [budget, setBudget] = useState<'free' | 'low_govt' | 'moderate' | 'any'>('low_govt');
  const [showAllTags, setShowAllTags] = useState(false);

  const [loading, setLoading] = useState(false);
  const [matches, setMatches] = useState<CareerSummary[] | null>(null);
  const [scholarships, setScholarships] = useState<Scholarship[]>([]);

  const country = locationKey === 'GLOBAL' ? 'GLOBAL' : 'IN';
  const region = locationKey === 'IN-ALL' || locationKey === 'GLOBAL' ? 'ALL' : locationKey;

  const visibleInterests = showAllTags ? interestsList : interestsList.slice(0, 6);

  const topLoved = [...allCareers]
    .sort((a, b) => (b.likes_count || 0) - (a.likes_count || 0))
    .slice(0, 4);

  function toggleInterest(id: string) {
    setSelectedInterests((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < 5 ? [...prev, id] : prev
    );
  }

  async function runMatch() {
    setLoading(true);
    try {
      const res = await fetch(apiUrl('/api/match'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          country,
          region,
          stage,
          interests: selectedInterests,
          style: 'any',
          budget,
        }),
      });
      const data = (await res.json()) as { matches?: CareerSummary[]; scholarships?: Scholarship[] };
      setMatches(data.matches || []);
      setScholarships(data.scholarships || []);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div id="quick-finder" className="fade-in-up" style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      {/* Clean Simple 3-Step Finder */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 16, alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <ExplorerBee size={52} className="desktop-only" />
            <div>
              <h2 className="section-title" style={{ marginBottom: 3 }}>
                <i className="fa-solid fa-compass fa-spin" style={{ color: '#0d9488', animationDuration: '8s' }} /> {t.simpleFinderTitle}
              </h2>
              <p className="muted" style={{ margin: 0, fontSize: '0.88rem' }}>{t.simpleFinderSub}</p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <ReadAloudButton text={`${t.simpleFinderTitle}. ${t.simpleFinderSub}`} lang={lang} />
            <span className="pill pill-free desktop-only">{t.noLoginBadge}</span>
          </div>
        </div>

        {/* Step 1: Location, Stage & Budget in 3 clean columns */}
        <div className="grid-3" style={{ marginBottom: 16 }}>
          <div>
            <label style={{ display: 'block', fontWeight: 700, fontSize: '0.84rem', marginBottom: 6 }}>
              {t.q1Location}
            </label>
            <select className="select" value={locationKey} onChange={(e) => setLocationKey(e.target.value)}>
              <option value="IN-ALL">{t.locIN}</option>
              <option value="GLOBAL">{t.locGlobal}</option>
              <optgroup label={lang === 'bn' ? 'ভারতের সব রাজ্য ও কেন্দ্রশাসিত অঞ্চল' : lang === 'hi' ? 'भारत के सभी राज्य व केंद्र शासित प्रदेश' : 'All 28 Indian States & 8 UTs'}>
                {INDIA_STATES_AND_UTS.map((r) => (
                  <option key={r.code} value={r.code}>
                    {r.code === 'IN-WB' ? t.locWB : `India — ${r.name} (${r.portalHint})`}
                  </option>
                ))}
              </optgroup>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: 700, fontSize: '0.84rem', marginBottom: 6 }}>
              {t.q2Stage}
            </label>
            <select className="select" value={stage} onChange={(e) => setStage(e.target.value as any)}>
              <option value="after_10th">{t.stage10}</option>
              <option value="after_12th">{t.stage12}</option>
              <option value="any">{t.stageAny}</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: 700, fontSize: '0.84rem', marginBottom: 6 }}>
              {t.q5Budget}
            </label>
            <select className="select" value={budget} onChange={(e) => setBudget(e.target.value as any)}>
              <option value="free">{t.budgetFree}</option>
              <option value="low_govt">{t.budgetLow}</option>
              <option value="moderate">{t.budgetMod}</option>
              <option value="any">{t.budgetAny}</option>
            </select>
          </div>
        </div>

        {/* Step 2: Clean Visual Curiosity Cards */}
        <div style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
            <label style={{ fontWeight: 700, fontSize: '0.86rem' }}>{t.q3Interests}</label>
            {interestsList.length > 6 && (
              <button type="button" className="btn btn-sm" onClick={() => setShowAllTags((v) => !v)}>
                {showAllTags ? t.showLessTags : t.showMoreTags}
              </button>
            )}
          </div>
          <div className="choice-grid">
            {visibleInterests.map((item) => {
              const active = selectedInterests.includes(item.id);
              const faIcon = INTEREST_ICONS[item.id] || 'fa-solid fa-star';
              return (
                <button
                  type="button"
                  key={item.id}
                  className={`choice-card ${active ? 'selected' : ''}`}
                  onClick={() => toggleInterest(item.id)}
                  style={{ display: 'flex', alignItems: 'center', gap: 10 }}
                >
                  <i className={`${faIcon} ${active ? 'fa-bounce' : ''}`} style={{ fontSize: '1.05rem', color: active ? 'var(--primary-dark)' : 'var(--accent)' }} />
                  <span>{translateInterest(item.id, item.label, lang)}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
          <button type="button" className="btn btn-primary" onClick={runMatch} disabled={loading}>
            <Sparkles size={17} /> {loading ? t.matchingBtn : t.findMyPaths}
          </button>
          <span className="muted" style={{ fontSize: '0.83rem' }}>
            {t.selectedCount}: <strong>{selectedInterests.length}</strong>
          </span>
        </div>
      </div>

      {/* Matched Careers Results */}
      {matches && (
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <h2 className="section-title" style={{ margin: 0 }}>
              <CheckCircle2 size={20} color="#0d9488" /> {t.topMatchesTitle} ({matches.length})
            </h2>
            <span className="muted" style={{ fontSize: '0.85rem' }}>
              {t.prioritizedFor} <strong>{locationKey}</strong>
            </span>
          </div>

          <div className="grid-3">
            {matches.map((c, idx) => {
              const st = getCategoryStyle(c.category);
              const isLiked = likedCareers.has(c.slug);
              const isSaved = savedCareers.has(c.slug);
              const isComparing = compareSlugs.includes(c.slug);
              const localTitle = translateCareerTitle(c.slug, c.title, lang, c.translations);
              const localSummary = translateCareerSummary(c.slug, c.summary, lang, c.translations);

              return (
                <div
                  key={c.slug}
                  className="colorful-card career-card fade-in-up"
                  style={{
                    background: darkMode ? st.darkGradient : st.gradient,
                    borderColor: st.accent,
                    animationDelay: `${Math.min(idx * 45, 350)}ms`,
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, marginBottom: 8 }}>
                      <span className="pill" style={{ background: st.badgeBg, color: st.badgeText }}>
                        <i className={st.faIcon} /> {translateCategory(c.category, lang)}
                      </span>

                      <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                        <ReadAloudButton text={`${localTitle}. ${localSummary}`} lang={lang} compact />
                        <button
                          type="button"
                          className={`btn-like ${isLiked ? 'liked heart-pop' : ''}`}
                          onClick={() => onToggleLikeCareer(c.slug)}
                          aria-label={`Like ${c.title}`}
                        >
                          <Heart size={14} fill={isLiked ? 'currentColor' : 'none'} /> {c.likes_count}
                        </button>
                      </div>
                    </div>

                    <h3 style={{ margin: '0 0 6px', fontSize: '1.08rem' }}>{localTitle}</h3>
                    <p className="muted" style={{ margin: '0 0 10px', fontSize: '0.86rem' }}>{localSummary}</p>

                    {c.best_path && (
                      <div style={{ fontSize: '0.81rem', display: 'flex', flexDirection: 'column', gap: 4, borderTop: '1px solid var(--border)', paddingTop: 10 }}>
                        <div style={{ fontWeight: 700, color: st.accent }}>
                          {translateRouteType(c.best_path.route_type, lang)} • {c.best_path.fee_estimate_local}
                        </div>
                        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }} className="muted">
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                            <Clock size={13} /> ~{Math.round((c.best_path.duration_months / 12) * 10) / 10} {t.yearsLabel}
                          </span>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                            <BookOpen size={13} /> {c.resource_count} {t.freeResources}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6, flexWrap: 'wrap', paddingTop: 8 }}>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button
                        type="button"
                        className={`btn btn-sm ${isSaved ? 'btn-primary' : ''}`}
                        onClick={() => onToggleSaveCareer(c.slug)}
                      >
                        <Bookmark size={13} fill={isSaved ? 'currentColor' : 'none'} /> {isSaved ? t.savedBtn : t.saveBtn}
                      </button>
                      <button
                        type="button"
                        className={`btn btn-sm ${isComparing ? 'btn-indigo' : ''}`}
                        onClick={() => onToggleCompare(c.slug)}
                      >
                        <Scale size={13} /> {isComparing ? t.comparingBadge : t.compareBtn}
                      </button>
                    </div>

                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => onOpenCareer(c.slug, country, region)}
                    >
                      {t.viewRoadmap} <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {scholarships.length > 0 && (
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <ScholarFox size={44} className="desktop-only" />
                <h3 className="section-title" style={{ margin: 0 }}>
                  <Award size={19} color="#d97706" /> {t.matchedScholarshipsTitle} ({scholarships.length})
                </h3>
              </div>
              <div className="grid-2">
                {scholarships.map((s) => {
                  const sName = translateScholarshipName(s.name, lang);
                  const sBenefit = translateScholarshipBenefit(s.name, s.benefit_summary, lang);
                  return (
                    <div key={s.id} style={{ border: '1.5px solid #f59e0b', borderRadius: 16, padding: 14, background: darkMode ? '#221c14' : '#fffbeb' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 4 }}>
                        <strong style={{ fontSize: '0.95rem' }}>{sName}</strong>
                        <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
                          <ReadAloudButton text={`${sName}. ${sBenefit}`} lang={lang} compact />
                          <span className="pill pill-free">{s.region_code === 'ALL' ? s.country_code : s.region_code}</span>
                          <span className={`pill ${s.funding_type === 'non_govt' ? 'pill-niche' : 'pill-warn'}`}>
                            {s.funding_type === 'non_govt' ? 'Non-Govt' : 'Govt'}
                          </span>
                        </div>
                      </div>
                      <p className="muted" style={{ fontSize: '0.83rem', margin: '4px 0' }}>{sBenefit}</p>
                      <a href={s.official_url} target="_blank" rel="noreferrer" style={{ fontSize: '0.82rem', fontWeight: 700 }}>
                        {t.officialPortal}
                      </a>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </>
      )}

      {/* Most Loved Careers Showcase */}
      {topLoved.length > 0 && (
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <CuriousLadybug size={46} className="desktop-only" />
              <div>
                <h2 className="section-title" style={{ marginBottom: 2 }}>
                  <Flame size={20} color="#e11d48" /> {t.topLovedTitle}
                </h2>
                <p className="muted" style={{ margin: 0, fontSize: '0.84rem' }}>{t.topLovedSub}</p>
              </div>
            </div>
            <button type="button" className="btn btn-indigo btn-sm" onClick={onGoToStories}>
              <i className="fa-solid fa-pen-to-square" /> {t.shareStoryBtn}
            </button>
          </div>

          <div className="top-loved-strip">
            {topLoved.map((c, idx) => {
              const st = getCategoryStyle(c.category);
              const isLiked = likedCareers.has(c.slug);
              const isComparing = compareSlugs.includes(c.slug);
              const localTitle = translateCareerTitle(c.slug, c.title, lang, c.translations);
              const localSummary = translateCareerSummary(c.slug, c.summary, lang, c.translations);
              return (
                <div
                  key={c.slug}
                  className="colorful-card fade-in-up"
                  style={{
                    background: darkMode ? st.darkGradient : st.gradient,
                    borderColor: st.accent,
                    animationDelay: `${idx * 60}ms`,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: 10,
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6, gap: 6 }}>
                      <span className="pill" style={{ background: st.badgeBg, color: st.badgeText }}>
                        <i className={st.faIcon} /> {translateCategory(c.category, lang)}
                      </span>
                      <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
                        <ReadAloudButton text={`${localTitle}. ${localSummary}`} lang={lang} compact />
                        <button
                          type="button"
                          className={`btn-like ${isLiked ? 'liked heart-pop' : ''}`}
                          onClick={() => onToggleLikeCareer(c.slug)}
                          aria-label={`Like ${c.title}`}
                        >
                          <Heart size={13} fill={isLiked ? 'currentColor' : 'none'} /> {c.likes_count}
                        </button>
                      </div>
                    </div>
                    <strong style={{ fontSize: '0.98rem', display: 'block' }}>{localTitle}</strong>
                  </div>

                  <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                    <button
                      type="button"
                      className={`btn btn-sm ${isComparing ? 'btn-indigo' : ''}`}
                      onClick={() => onToggleCompare(c.slug)}
                      title={t.compareBtn}
                    >
                      <Scale size={13} />
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      style={{ flex: 1 }}
                      onClick={() => onOpenCareer(c.slug, country, region)}
                    >
                      {t.viewRoadmap} <ArrowRight size={13} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <SecondChanceGuide lang={lang} onFilterEarnWhileLearn={onFilterEarnWhileLearn} />

      <CostRoiCalculator lang={lang} />

      <DocumentsChecklist lang={lang} />
    </div>
  );
}
