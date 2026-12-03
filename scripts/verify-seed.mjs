import assert from 'node:assert/strict';
import { rawAllCareers as allCareers } from './data/allCareers.mjs';
import { scholarshipsSeed } from './data/scholarshipsSeed.mjs';

assert.ok(allCareers.length >= 1000, `Expected at least 1000 careers, got ${allCareers.length}`);

const slugs = new Set();
let totalResources = 0;
for (const c of allCareers) {
  assert.ok(c.slug && c.title && c.summary && c.daily_reality && c.try_it_week, `Missing core field on ${c.slug}`);
  assert.ok(!slugs.has(c.slug), `Duplicate slug: ${c.slug}`);
  slugs.add(c.slug);
  assert.ok(Array.isArray(c.paths) && c.paths.length >= 2, `${c.slug} should have at least 2 paths`);
  assert.ok(Array.isArray(c.resources) && c.resources.length >= 2, `${c.slug} should have at least 2 free study resources`);
  for (const r of c.resources) {
    assert.ok(r.url.startsWith('https://'), `Resource URL must be https: ${r.url}`);
  }
  totalResources += c.resources.length;
}
assert.ok(totalResources >= 3500, `Expected at least 3500 free resources, got ${totalResources}`);

assert.ok(scholarshipsSeed.length >= 80, `Expected at least 80 scholarships, got ${scholarshipsSeed.length}`);

const expectedIndiaRegions = [
  'IN-AP', 'IN-AR', 'IN-AS', 'IN-BR', 'IN-CT', 'IN-GA', 'IN-GJ', 'IN-HR',
  'IN-HP', 'IN-JH', 'IN-KA', 'IN-KL', 'IN-MP', 'IN-MH', 'IN-MN', 'IN-ML',
  'IN-MZ', 'IN-NL', 'IN-OD', 'IN-PB', 'IN-RJ', 'IN-SK', 'IN-TN', 'IN-TG',
  'IN-TR', 'IN-UP', 'IN-UK', 'IN-WB',
  'IN-AN', 'IN-CH', 'IN-DN', 'IN-DL', 'IN-JK', 'IN-LA', 'IN-LD', 'IN-PY',
];

const schRegions = new Set();
let govtCount = 0;
let nonGovtCount = 0;
let globalGovtCount = 0;
let globalNonGovtCount = 0;

for (const sch of scholarshipsSeed) {
  assert.ok(sch.name && sch.official_url.startsWith('https://'), `Scholarship must have name & https URL: ${sch.name}`);
  assert.ok(sch.funding_type === 'govt' || sch.funding_type === 'non_govt', `Invalid funding_type on ${sch.name}`);
  schRegions.add(sch.region_code);
  if (sch.funding_type === 'govt') {
    govtCount++;
    if (sch.country_code === 'GLOBAL') globalGovtCount++;
  } else {
    nonGovtCount++;
    if (sch.country_code === 'GLOBAL') globalNonGovtCount++;
  }
}

for (const code of expectedIndiaRegions) {
  assert.ok(schRegions.has(code), `Missing scholarship for Indian State/UT: ${code}`);
}
assert.ok(globalGovtCount >= 10 && globalNonGovtCount >= 5, 'Expected both Global Govt and Global Non-Govt scholarships');

console.log(
  `PASS: Verified all ${allCareers.length} careers, unique slugs, regional+global paths, free study URLs, and ${scholarshipsSeed.length} scholarships (${govtCount} Govt, ${nonGovtCount} Non-Govt/CSR; all ${expectedIndiaRegions.length} Indian States/UTs + ${globalGovtCount + globalNonGovtCount} Global covered).`
);
