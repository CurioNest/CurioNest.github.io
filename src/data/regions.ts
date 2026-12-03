export interface IndiaRegionOption {
  code: string;
  name: string;
  portalHint: string;
  kind: 'state' | 'ut';
}

export const INDIA_STATES_AND_UTS: IndiaRegionOption[] = [
  // 28 States (alphabetical, with WB also accessible clearly)
  { code: 'IN-AP', name: 'Andhra Pradesh', portalHint: 'Jnanabhumi / Vidya Deevena', kind: 'state' },
  { code: 'IN-AR', name: 'Arunachal Pradesh', portalHint: 'APST Umbrella & NSP', kind: 'state' },
  { code: 'IN-AS', name: 'Assam', portalHint: 'Assam SESP / Ishan Uday', kind: 'state' },
  { code: 'IN-BR', name: 'Bihar', portalHint: 'PMS Online / Kanya Utthan', kind: 'state' },
  { code: 'IN-CT', name: 'Chhattisgarh', portalHint: 'CG Post-Matric Portal', kind: 'state' },
  { code: 'IN-GA', name: 'Goa', portalHint: 'CM Scholarship Portal', kind: 'state' },
  { code: 'IN-GJ', name: 'Gujarat', portalHint: 'Digital Gujarat / MYSY', kind: 'state' },
  { code: 'IN-HR', name: 'Haryana', portalHint: 'Har-Chhatravratti / SARAL', kind: 'state' },
  { code: 'IN-HP', name: 'Himachal Pradesh', portalHint: 'HP ePASS', kind: 'state' },
  { code: 'IN-JH', name: 'Jharkhand', portalHint: 'e-Kalyan Jharkhand', kind: 'state' },
  { code: 'IN-KA', name: 'Karnataka', portalHint: 'SSP Karnataka / Vidyasiri', kind: 'state' },
  { code: 'IN-KL', name: 'Kerala', portalHint: 'e-Grantz / DCE Kerala', kind: 'state' },
  { code: 'IN-MP', name: 'Madhya Pradesh', portalHint: 'MPTAAS / Medhavi Vidyarthi', kind: 'state' },
  { code: 'IN-MH', name: 'Maharashtra', portalHint: 'MahaDBT', kind: 'state' },
  { code: 'IN-MN', name: 'Manipur', portalHint: 'Manipur OBC/SC & NSP', kind: 'state' },
  { code: 'IN-ML', name: 'Meghalaya', portalHint: 'Meghalaya One / NSP', kind: 'state' },
  { code: 'IN-MZ', name: 'Mizoram', portalHint: 'Mizoram Scholarship Board', kind: 'state' },
  { code: 'IN-NL', name: 'Nagaland', portalHint: 'Nagaland Common Portal', kind: 'state' },
  { code: 'IN-OD', name: 'Odisha', portalHint: 'Odisha State Scholarship', kind: 'state' },
  { code: 'IN-PB', name: 'Punjab', portalHint: 'Punjab Scholarship / Ashirwad', kind: 'state' },
  { code: 'IN-RJ', name: 'Rajasthan', portalHint: 'SJE / Kali Bai / SSO', kind: 'state' },
  { code: 'IN-SK', name: 'Sikkim', portalHint: 'Sikkim Student Portal / NSP', kind: 'state' },
  { code: 'IN-TN', name: 'Tamil Nadu', portalHint: 'TNSSP / Pudhumai Penn', kind: 'state' },
  { code: 'IN-TG', name: 'Telangana', portalHint: 'Telangana ePASS', kind: 'state' },
  { code: 'IN-TR', name: 'Tripura', portalHint: 'BMS Tripura / NSP', kind: 'state' },
  { code: 'IN-UP', name: 'Uttar Pradesh', portalHint: 'UP Scholarship', kind: 'state' },
  { code: 'IN-UK', name: 'Uttarakhand', portalHint: 'Uttarakhand Scholarship Portal', kind: 'state' },
  { code: 'IN-WB', name: 'West Bengal', portalHint: 'SVMCM, Kanyashree, Aikyashree, Oasis', kind: 'state' },
  // 8 Union Territories
  { code: 'IN-AN', name: 'Andaman & Nicobar Islands', portalHint: 'NSP / UT Merit Grant', kind: 'ut' },
  { code: 'IN-CH', name: 'Chandigarh', portalHint: 'Chandigarh Edu / NSP', kind: 'ut' },
  { code: 'IN-DN', name: 'Dadra & Nagar Haveli and Daman & Diu', portalHint: 'NSP / UT Scheme', kind: 'ut' },
  { code: 'IN-DL', name: 'Delhi (NCT)', portalHint: 'e-District Delhi', kind: 'ut' },
  { code: 'IN-JK', name: 'Jammu & Kashmir', portalHint: 'AICTE PM-USPY / NSP', kind: 'ut' },
  { code: 'IN-LA', name: 'Ladakh', portalHint: 'PM-USPY / NSP Ladakh', kind: 'ut' },
  { code: 'IN-LD', name: 'Lakshadweep', portalHint: 'NSP / UT Scholarship', kind: 'ut' },
  { code: 'IN-PY', name: 'Puducherry', portalHint: 'e-District Puducherry', kind: 'ut' },
];

export const INDIA_REGION_NAME_MAP: Record<string, string> = Object.fromEntries(
  INDIA_STATES_AND_UTS.map((r) => [r.code, r.name])
);

const STATE_CODE_ALIASES: Record<string, string> = {
  OR: 'IN-OD',
  TS: 'IN-TG',
  CG: 'IN-CT',
  UT: 'IN-UK',
  UA: 'IN-UK',
  DD: 'IN-DN',
  DH: 'IN-DN',
  OD: 'IN-OD',
  TG: 'IN-TG',
  CT: 'IN-CT',
  UK: 'IN-UK',
  DN: 'IN-DN',
};

const STATE_NAME_ALIASES: Record<string, string> = {
  orissa: 'IN-OD',
  pondicherry: 'IN-PY',
  delhi: 'IN-DL',
  'nct of delhi': 'IN-DL',
  'national capital territory of delhi': 'IN-DL',
  'jammu and kashmir': 'IN-JK',
  'jammu & kashmir': 'IN-JK',
  'andaman and nicobar': 'IN-AN',
  'andaman and nicobar islands': 'IN-AN',
  'dadra and nagar haveli': 'IN-DN',
  'daman and diu': 'IN-DN',
  'dadra and nagar haveli and daman and diu': 'IN-DN',
};

export function normalizeIndiaStateCode(regionCode?: string | null, regionName?: string | null): string | null {
  const code = (regionCode || '').trim().toUpperCase().replace(/^IN-/, '');
  if (code) {
    const direct = `IN-${code}`;
    if (INDIA_REGION_NAME_MAP[direct]) return direct;
    if (STATE_CODE_ALIASES[code]) return STATE_CODE_ALIASES[code];
  }

  const name = (regionName || '').trim().toLowerCase().replace(/\s+/g, ' ');
  if (name) {
    if (STATE_NAME_ALIASES[name]) return STATE_NAME_ALIASES[name];
    const match = INDIA_STATES_AND_UTS.find(
      (r) => r.name.toLowerCase() === name || name.includes(r.name.toLowerCase()) || r.name.toLowerCase().includes(name)
    );
    if (match) return match.code;
  }
  return null;
}

export function resolveGeoToUserLocation(input: {
  countryCode?: string | null;
  regionCode?: string | null;
  regionName?: string | null;
  city?: string | null;
  source?: 'ip_cf' | 'ip_lookup' | 'timezone' | 'manual' | 'fallback';
}) {
  const cc = (input.countryCode || '').trim().toUpperCase();
  const city = (input.city || '').trim() || undefined;
  const source = input.source || 'fallback';

  if (cc === 'IN') {
    const matchedCode = normalizeIndiaStateCode(input.regionCode, input.regionName);
    if (matchedCode) {
      const stateName = INDIA_REGION_NAME_MAP[matchedCode];
      return {
        country: 'IN',
        region: matchedCode,
        label: `India — ${stateName}`,
        shortLabel: `${stateName}, India`,
        city,
        source,
      };
    }
    return {
      country: 'IN',
      region: 'ALL',
      label: 'India — All States / National',
      shortLabel: city ? `${city}, India` : 'India (All States)',
      city,
      source,
    };
  }

  if (cc && cc !== 'T1' && cc !== 'XX' && cc !== 'LOCAL') {
    if (cc === 'GLOBAL') {
      return {
        country: 'GLOBAL',
        region: 'ALL',
        label: 'Global / Outside India',
        shortLabel: 'Global',
        city,
        source,
      };
    }
    return {
      country: 'GLOBAL',
      region: 'ALL',
      label: city ? `${city}, ${cc} (Global)` : `${cc} (Global / Worldwide)`,
      shortLabel: city ? `${city}, ${cc}` : `${cc} (Global)`,
      city,
      source,
    };
  }

  return {
    country: 'IN',
    region: 'ALL',
    label: 'India — All States / National',
    shortLabel: 'India (All States)',
    source: 'fallback' as const,
  };
}

export function toLocationKey(country: string, region: string): string {
  if (country === 'GLOBAL') return 'GLOBAL';
  if (country === 'IN' && region && region !== 'ALL') return region;
  return 'IN-ALL';
}

export function fromLocationKey(key: string) {
  if (key === 'GLOBAL') {
    return resolveGeoToUserLocation({ countryCode: 'GLOBAL', source: 'manual' });
  }
  if (key === 'IN-ALL' || key === 'IN' || !key) {
    return resolveGeoToUserLocation({ countryCode: 'IN', source: 'manual' });
  }
  return resolveGeoToUserLocation({ countryCode: 'IN', regionCode: key, source: 'manual' });
}
