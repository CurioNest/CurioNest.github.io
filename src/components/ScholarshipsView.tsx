import { useEffect, useState } from 'react';
import { Award, ExternalLink, Search } from 'lucide-react';
import type { LanguageCode, Scholarship, UserLocation } from '../types';
import { UI_TEXT } from '../i18n';
import { INDIA_STATES_AND_UTS } from '../data/regions';
import { apiUrl } from '../utils/api';
import { translateScholarshipBenefit, translateScholarshipName } from '../translations/contentI18n';
import { ScholarFox } from './Mascots';
import { ReadAloudButton } from './ReadAloudButton';
import { DocumentsChecklist } from './DocumentsChecklist';
import { DeadlineCalendar } from './DeadlineCalendar';
import { CostRoiCalculator } from './CostRoiCalculator';

interface Props {
  lang: LanguageCode;
  darkMode: boolean;
  userLocation: UserLocation;
  locationReady: boolean;
}

const PAGE_SIZE = 24;

export function ScholarshipsView({ lang, darkMode, userLocation, locationReady }: Props) {
  const t = UI_TEXT[lang];
  const [scholarships, setScholarships] = useState<Scholarship[]>([]);
  const [country, setCountry] = useState(() => userLocation.country);
  const [region, setRegion] = useState(() => (userLocation.region === 'ALL' ? '' : userLocation.region));
  const [stage, setStage] = useState('');
  const [fundingType, setFundingType] = useState<'govt' | 'non_govt' | ''>('');
  const [exactRegion, setExactRegion] = useState(false);
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [govtCount, setGovtCount] = useState(0);
  const [nonGovtCount, setNonGovtCount] = useState(0);

  useEffect(() => {
    setCountry(userLocation.country);
    setRegion(userLocation.region === 'ALL' ? '' : userLocation.region);
  }, [userLocation.country, userLocation.region]);

  useEffect(() => {
    if (!locationReady) return;
    setVisibleCount(PAGE_SIZE);
    const params = new URLSearchParams();
    if (country) params.set('country', country);
    if (region) params.set('region', region);
    if (stage) params.set('stage', stage);
    if (fundingType) params.set('funding_type', fundingType);
    if (exactRegion && (country || region)) params.set('exact_region', '1');
    if (q) params.set('q', q);

    setLoading(true);
    fetch(apiUrl(`/api/scholarships?${params.toString()}`))
      .then((r) => r.json() as Promise<{ scholarships?: Scholarship[]; govtCount?: number; nonGovtCount?: number }>)
      .then((d) => {
        setScholarships(d.scholarships || []);
        setGovtCount(d.govtCount ?? 0);
        setNonGovtCount(d.nonGovtCount ?? 0);
      })
      .finally(() => setLoading(false));
  }, [country, region, stage, fundingType, exactRegion, q, locationReady]);

  return (
    <div className="fade-in-up" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <ScholarFox size={54} className="desktop-only" />
            <div>
              <h2 className="section-title" style={{ marginBottom: 4 }}>
                <Award size={20} color="#d97706" /> {t.schHubTitle}
              </h2>
              <p className="muted" style={{ margin: 0, fontSize: '0.9rem' }}>
                {t.schHubSub}
              </p>
            </div>
          </div>
          <ReadAloudButton text={`${t.schHubTitle}. ${t.schHubSub}`} lang={lang} />
        </div>

        <div className="grid-2">
          <div style={{ position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: 12, top: 12, color: 'var(--muted)' }} />
            <input
              className="input"
              style={{ paddingLeft: 36 }}
              placeholder={t.schSearchPh}
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <select
              className="select"
              style={{ flex: 1 }}
              value={region || country}
              onChange={(e) => {
                const v = e.target.value;
                if (v.startsWith('IN-')) {
                  setCountry('IN');
                  setRegion(v);
                } else {
                  setCountry(v);
                  setRegion('');
                }
              }}
            >
              <option value="">{t.allLocations}</option>
              <option value="IN">{t.locIN}</option>
              <option value="GLOBAL">{t.locGlobal}</option>
              <optgroup label={lang === 'bn' ? 'ভারতের সব রাজ্য ও কেন্দ্রশাসিত অঞ্চল (৩৬টি)' : lang === 'hi' ? 'भारत के सभी राज्य व केंद्र शासित प्रदेश (36)' : 'All 28 Indian States & 8 Union Territories'}>
                {INDIA_STATES_AND_UTS.map((r) => (
                  <option key={r.code} value={r.code}>
                    {r.code === 'IN-WB' ? t.locWB : `India — ${r.name} (${r.portalHint})`}
                  </option>
                ))}
              </optgroup>
            </select>

            <select className="select" style={{ flex: 1 }} value={stage} onChange={(e) => setStage(e.target.value)}>
              <option value="">{t.allStages}</option>
              <option value="after_10th">{t.stage10}</option>
              <option value="after_12th">{t.stage12}</option>
              <option value="research">Research / Masters / PhD</option>
            </select>
          </div>
        </div>

        <div className="filter-bar" style={{ marginTop: 12, display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
          <button
            type="button"
            className={`chip ${fundingType === '' ? 'active' : ''}`}
            onClick={() => setFundingType('')}
          >
            <i className="fa-solid fa-layer-group" /> {lang === 'bn' ? 'সব বৃত্তি' : lang === 'hi' ? 'सभी छात्रवृत्ति' : 'All'} ({scholarships.length})
          </button>
          <button
            type="button"
            className={`chip ${fundingType === 'govt' ? 'active' : ''}`}
            onClick={() => setFundingType(fundingType === 'govt' ? '' : 'govt')}
          >
            <i className="fa-solid fa-landmark" /> {lang === 'bn' ? 'সরকারি (Govt)' : lang === 'hi' ? 'सरकारी (Govt)' : 'Government'} ({govtCount})
          </button>
          <button
            type="button"
            className={`chip ${fundingType === 'non_govt' ? 'active' : ''}`}
            onClick={() => setFundingType(fundingType === 'non_govt' ? '' : 'non_govt')}
          >
            <i className="fa-solid fa-hand-holding-heart" /> {lang === 'bn' ? 'বেসরকারি / CSR / ফাউন্ডেশন' : lang === 'hi' ? 'गैर-सरकारी / CSR / फाउंडेशन' : 'Non-Govt / CSR & Trusts'} ({nonGovtCount})
          </button>
          {(country || region) && (
            <button
              type="button"
              className={`chip ${exactRegion ? 'active' : ''}`}
              onClick={() => setExactRegion(!exactRegion)}
            >
              <i className="fa-solid fa-location-crosshairs" /> {lang === 'bn' ? 'শুধু নির্বাচিত অঞ্চল' : lang === 'hi' ? 'केवल चुना गया क्षेत्र' : 'Selected Region Only'}
            </button>
          )}
        </div>
      </div>

      {loading ? (
        <div className="card">Loading scholarships from D1...</div>
      ) : (
        <>
          <div className="grid-2">
            {scholarships.slice(0, visibleCount).map((s, idx) => {
              const sName = translateScholarshipName(s.name, lang);
              const sBenefit = translateScholarshipBenefit(s.name, s.benefit_summary, lang);
              const isNonGovt = s.funding_type === 'non_govt';
              return (
                <div
                  key={s.id}
                  className="colorful-card fade-in-up"
                  style={{
                    background: darkMode
                      ? 'linear-gradient(135deg, #2b1d0d 0%, #1c2430 100%)'
                      : isNonGovt
                        ? 'linear-gradient(135deg, #f5f3ff 0%, #fdf2f8 100%)'
                        : 'linear-gradient(135deg, #fffbeb 0%, #fefce8 100%)',
                    borderColor: isNonGovt ? '#8b5cf6' : '#f59e0b',
                    animationDelay: `${Math.min(idx * 35, 250)}ms`,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: 10,
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                      <div className="badges-row">
                        <span className="pill pill-free">{s.region_code === 'ALL' ? s.country_code : s.region_code}</span>
                        <span className={`pill ${isNonGovt ? 'pill-niche' : 'pill-warn'}`}>
                          {isNonGovt ? 'Non-Govt / CSR' : 'Govt'}
                        </span>
                        {s.target_stages.map((st) => (
                          <span key={st} className="pill pill-remote">{st.replace('_', ' ')}</span>
                        ))}
                      </div>
                      <ReadAloudButton text={`${sName}. ${sBenefit}`} lang={lang} compact />
                    </div>
                    <h3 style={{ margin: '0 0 6px', fontSize: '1.05rem' }}>{sName}</h3>
                    <p style={{ margin: '0 0 8px', fontSize: '0.88rem' }}>{sBenefit}</p>
                    <div className="muted" style={{ fontSize: '0.83rem' }}>
                      <div><strong>{t.eligibilityLabel}</strong> {s.eligible_groups}</div>
                      <div><strong>{t.incomeLabel}</strong> {s.income_limit}</div>
                      <div><strong>{t.windowLabel}</strong> {s.open_window}</div>
                    </div>
                  </div>
                  <div>
                    <a href={s.official_url} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm" style={{ textDecoration: 'none' }}>
                      {t.visitPortal} <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
          {visibleCount < scholarships.length && (
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: 10 }}>
              <button
                type="button"
                className="btn btn-indigo"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
              >
                {lang === 'bn'
                  ? `আরও বৃত্তি দেখুন (+${Math.min(PAGE_SIZE, scholarships.length - visibleCount)}, বাকি ${scholarships.length - visibleCount})`
                  : lang === 'hi'
                    ? `और छात्रवृत्ति देखें (+${Math.min(PAGE_SIZE, scholarships.length - visibleCount)}, शेष ${scholarships.length - visibleCount})`
                    : `Show More (+${Math.min(PAGE_SIZE, scholarships.length - visibleCount)}, ${scholarships.length - visibleCount} more)`}
              </button>
            </div>
          )}
        </>
      )}

      <DeadlineCalendar lang={lang} />

      <CostRoiCalculator lang={lang} />

      <DocumentsChecklist lang={lang} />
    </div>
  );
}
