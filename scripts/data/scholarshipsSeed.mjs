import { indiaStatesScholarships } from './scholarships/indiaStatesAll.mjs';
import { indiaNationalGovtScholarships } from './scholarships/indiaNationalGovt.mjs';
import { indiaNonGovtCsrScholarships } from './scholarships/indiaNonGovtCsr.mjs';
import { globalScholarships } from './scholarships/globalGovtAndNonGovt.mjs';

const combined = [
  ...indiaStatesScholarships,
  ...indiaNationalGovtScholarships,
  ...indiaNonGovtCsrScholarships,
  ...globalScholarships,
];

// Defensive deduplication by normalized scholarship name
const seenNames = new Set();
export const scholarshipsSeed = [];
for (const sch of combined) {
  const key = sch.name.trim().toLowerCase();
  if (seenNames.has(key)) continue;
  seenNames.add(key);
  scholarshipsSeed.push({
    funding_type: sch.funding_type || 'govt',
    ...sch,
  });
}
