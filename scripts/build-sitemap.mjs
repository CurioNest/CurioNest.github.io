import fs from 'node:fs';
import path from 'node:path';
import { allCareers } from './data/allCareers.mjs';

const SITE_URL = 'https://curionest.github.io';
const lastmod = new Date().toISOString().slice(0, 10);

function xmlEscape(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const urls = [
  { loc: `${SITE_URL}/`, changefreq: 'weekly', priority: '1.0' },
  ...allCareers.map((c) => ({
    loc: `${SITE_URL}/?career=${encodeURIComponent(c.slug)}`,
    changefreq: 'monthly',
    priority: '0.8',
  })),
];

const lines = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.map(
    (u) =>
      `  <url>\n    <loc>${xmlEscape(u.loc)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
  ),
  '</urlset>',
];

const outPath = path.resolve(process.cwd(), 'public', 'sitemap.xml');
fs.writeFileSync(outPath, lines.join('\n') + '\n', 'utf8');
console.log(`Generated ${outPath} with ${urls.length} URLs (homepage + ${allCareers.length} careers).`);
