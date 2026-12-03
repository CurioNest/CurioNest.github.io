import { careersPart1 } from './careersPart1.mjs';
import { careersPart2 } from './careersPart2.mjs';
import { catalogTechCyber } from './catalog/catalogTechCyber.mjs';
import { catalogPureScience } from './catalog/catalogPureScience.mjs';
import { catalogHealthcareAllied } from './catalog/catalogHealthcareAllied.mjs';
import { catalogEngineeringTrades } from './catalog/catalogEngineeringTrades.mjs';
import { catalogCreativeMedia } from './catalog/catalogCreativeMedia.mjs';
import { catalogBusinessLawPolicy } from './catalog/catalogBusinessLawPolicy.mjs';
import { catalogAviationHospitalityEducationSports } from './catalog/catalogAviationHospitalityEducationSports.mjs';
import { catalogTechCyber2 } from './catalog/catalogTechCyber2.mjs';
import { catalogPureScience2 } from './catalog/catalogPureScience2.mjs';
import { catalogHealthcareAllied2 } from './catalog/catalogHealthcareAllied2.mjs';
import { catalogEngineeringTrades2 } from './catalog/catalogEngineeringTrades2.mjs';
import { catalogCreativeMedia2 } from './catalog/catalogCreativeMedia2.mjs';
import { catalogBusinessLawPolicy2 } from './catalog/catalogBusinessLawPolicy2.mjs';
import { catalogAviationMobilityHospitalityEdu2 } from './catalog/catalogAviationMobilityHospitalityEdu2.mjs';

export const rawAllCareers = [
  ...careersPart1,
  ...careersPart2,
  ...catalogTechCyber,
  ...catalogPureScience,
  ...catalogHealthcareAllied,
  ...catalogEngineeringTrades,
  ...catalogCreativeMedia,
  ...catalogBusinessLawPolicy,
  ...catalogAviationHospitalityEducationSports,
  ...catalogTechCyber2,
  ...catalogPureScience2,
  ...catalogHealthcareAllied2,
  ...catalogEngineeringTrades2,
  ...catalogCreativeMedia2,
  ...catalogBusinessLawPolicy2,
  ...catalogAviationMobilityHospitalityEdu2,
];

const seen = new Set();
export const allCareers = [];
for (const c of rawAllCareers) {
  if (seen.has(c.slug)) continue;
  seen.add(c.slug);
  allCareers.push(c);
}
