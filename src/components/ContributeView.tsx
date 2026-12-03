import { useEffect, useState } from 'react';
import { Sparkles, Send, CheckCircle2, Globe2, Award } from 'lucide-react';
import type { LanguageCode, UserLocation } from '../types';
import { UI_TEXT } from '../i18n';
import { ExplorerBee, StoryButterfly } from './Mascots';
import { apiUrl } from '../utils/api';

interface Props {
  lang: LanguageCode;
  userLocation: UserLocation;
  prefillTitle?: string;
  onCreatedSubmission: () => void;
  onOpenCareer: (slug: string, country: string, region: string) => void;
}

export function ContributeView({ lang, userLocation, prefillTitle = '', onCreatedSubmission, onOpenCareer }: Props) {
  const t = UI_TEXT[lang];
  const [aiTitle, setAiTitle] = useState(prefillTitle);
  const [aiCountry, setAiCountry] = useState(() => userLocation.country);
  const [aiRegion, setAiRegion] = useState(() => userLocation.region);
  const [aiNotes, setAiNotes] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState<any>(null);
  const [aiError, setAiError] = useState('');

  const [subType, setSubType] = useState<'scholarship' | 'new_career'>('scholarship');
  const [vTitle, setVTitle] = useState('');
  const [vCountry, setVCountry] = useState(() => userLocation.country);
  const [vRegion, setVRegion] = useState(() => userLocation.region);
  const [vSourceUrl, setVSourceUrl] = useState('');
  const [vBenefitOrSummary, setVBenefitOrSummary] = useState('');
  const [vEligibleOrSyllabus, setVEligibleOrSyllabus] = useState('');
  const [vName, setVName] = useState('');
  const [vLoading, setVLoading] = useState(false);
  const [vSuccess, setVSuccess] = useState('');

  useEffect(() => {
    setAiCountry(userLocation.country);
    setAiRegion(userLocation.region);
    setVCountry(userLocation.country);
    setVRegion(userLocation.region);
  }, [userLocation.country, userLocation.region]);

  useEffect(() => {
    if (prefillTitle) setAiTitle(prefillTitle);
  }, [prefillTitle]);

  async function handleAiDraft(e: React.FormEvent) {
    e.preventDefault();
    if (!aiTitle.trim()) return;
    setAiLoading(true);
    setAiError('');
    setAiResult(null);
    try {
      const res = await fetch(apiUrl('/api/ai/draft-career'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: aiTitle.trim(),
          country: aiCountry,
          region: aiRegion,
          notes: aiNotes,
        }),
      });
      const data = (await res.json()) as any;
      if (!res.ok) {
        setAiError(data.error || 'Could not draft career');
      } else {
        setAiResult(data);
        onCreatedSubmission();
      }
    } finally {
      setAiLoading(false);
    }
  }

  async function handleVolunteerSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!vTitle.trim()) return;
    setVLoading(true);
    setVSuccess('');
    try {
      const payload =
        subType === 'scholarship'
          ? {
              benefit_summary: vBenefitOrSummary,
              eligible_groups: vEligibleOrSyllabus,
              income_limit: 'See official portal',
              open_window: 'Annual',
              target_stages: ['after_10th', 'after_12th'],
              relevant_categories: ['ALL'],
            }
          : {
              category: 'Pure Science & Research',
              summary: vBenefitOrSummary,
              daily_reality: vBenefitOrSummary,
              interest_tags: ['problem-solving', 'science-discovery'],
              try_it_week: 'Explore free introductory resources listed.',
              regional_route: {
                route_title: `${vCountry}/${vRegion} Community Route`,
                steps: [vEligibleOrSyllabus || 'Complete school foundations and apply to accredited programs.'],
                syllabus_focus: vEligibleOrSyllabus || 'Core domain syllabus',
                duration_months: 36,
                cost_tier: 'low_govt',
                fee_estimate_local: 'Check official institute',
              },
              free_resources: [
                {
                  stage_label: '1. Foundations',
                  title: 'Recommended Free Resource',
                  provider: 'Community Link',
                  url: vSourceUrl || 'https://swayam.gov.in',
                  resource_type: 'course',
                },
              ],
            };

      const res = await fetch(apiUrl('/api/submissions'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          submission_type: subType,
          title: vTitle.trim(),
          country_code: vCountry,
          region_code: vRegion,
          source_url: vSourceUrl,
          contributor_name: vName || 'Global Volunteer',
          payload,
        }),
      });
      if (res.ok) {
        setVSuccess('Submitted to the Review Queue! Open Review Queue to approve it live into D1.');
        setVTitle('');
        setVBenefitOrSummary('');
        setVEligibleOrSyllabus('');
        setVSourceUrl('');
        onCreatedSubmission();
      }
    } finally {
      setVLoading(false);
    }
  }

  return (
    <div className="grid-2 fade-in-up" style={{ alignItems: 'start' }}>
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
          <StoryButterfly size={54} />
          <div>
            <h2 className="section-title" style={{ marginBottom: 4 }}>
              <Sparkles size={20} color="#4f46e5" /> {t.aiDraftTitle}
            </h2>
            <p className="muted" style={{ margin: 0, fontSize: '0.86rem' }}>{t.aiDraftSub}</p>
          </div>
        </div>

        <form onSubmit={handleAiDraft} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div>
            <label style={{ display: 'block', fontWeight: 700, fontSize: '0.84rem', marginBottom: 4 }}>
              {t.careerNameLabel}
            </label>
            <input
              className="input"
              placeholder={t.careerNamePh}
              value={aiTitle}
              onChange={(e) => setAiTitle(e.target.value)}
              required
            />
          </div>

          <div className="grid-2">
            <div>
              <label style={{ display: 'block', fontWeight: 700, fontSize: '0.84rem', marginBottom: 4 }}>
                {t.countryLabel}
              </label>
              <select className="select" value={aiCountry} onChange={(e) => setAiCountry(e.target.value)}>
                <option value="IN">India (IN)</option>
                <option value="GLOBAL">Global (Worldwide)</option>
                <option value="US">United States</option>
                <option value="UK">United Kingdom</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontWeight: 700, fontSize: '0.84rem', marginBottom: 4 }}>
                {t.stateLabel}
              </label>
              <input
                className="input"
                value={aiRegion}
                onChange={(e) => setAiRegion(e.target.value)}
                placeholder="IN-WB or ALL"
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: 700, fontSize: '0.84rem', marginBottom: 4 }}>
              {t.notesLabel}
            </label>
            <textarea
              className="textarea"
              rows={2}
              placeholder={t.notesPh}
              value={aiNotes}
              onChange={(e) => setAiNotes(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-indigo" disabled={aiLoading}>
            <Sparkles size={16} /> {aiLoading ? t.genAiBusy : t.genAiBtn}
          </button>
        </form>

        {aiError && <p style={{ color: 'var(--danger)', fontSize: '0.88rem' }}>{aiError}</p>}

        {aiResult?.already_exists && (
          <div style={{ marginTop: 14, padding: 12, background: 'var(--primary-soft)', borderRadius: 12 }}>
            <strong>"{aiResult.career.title}" already exists in the Atlas!</strong>
            <div style={{ marginTop: 8 }}>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => onOpenCareer(aiResult.career.slug, aiCountry, aiRegion)}
              >
                {t.viewRoadmap}
              </button>
            </div>
          </div>
        )}

        {aiResult?.draft && (
          <div style={{ marginTop: 16, border: '1.5px solid var(--indigo)', borderRadius: 14, padding: 14, background: 'var(--indigo-soft)' }}>
            <div className="badges-row" style={{ marginBottom: 6 }}>
              <span className="pill pill-niche">AI Draft Preview</span>
              <span className="pill pill-free">Engine: {aiResult.engine}</span>
            </div>
            <h3 style={{ margin: '4px 0' }}>{aiResult.draft.title}</h3>
            <p className="muted" style={{ fontSize: '0.86rem', margin: '4px 0 8px' }}>{aiResult.draft.summary}</p>
            <div style={{ fontSize: '0.83rem', marginBottom: 8 }}>
              <strong>{t.tryWeekTitle}:</strong> {aiResult.draft.try_it_week}
            </div>
            <div style={{ fontSize: '0.82rem' }}>
              <CheckCircle2 size={14} style={{ verticalAlign: 'middle' }} /> Saved to <strong>Review Queue (#{aiResult.submission_id})</strong>!
            </div>
          </div>
        )}
      </div>

      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
          <ExplorerBee size={54} />
          <div>
            <h2 className="section-title" style={{ marginBottom: 4 }}>
              <Globe2 size={20} color="#0d9488" /> {t.volTitle}
            </h2>
            <p className="muted" style={{ margin: 0, fontSize: '0.86rem' }}>{t.volSub}</p>
          </div>
        </div>

        <form onSubmit={handleVolunteerSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              className={`btn btn-sm ${subType === 'scholarship' ? 'btn-primary' : ''}`}
              onClick={() => setSubType('scholarship')}
            >
              <Award size={14} /> {t.addSchBtn}
            </button>
            <button
              type="button"
              className={`btn btn-sm ${subType === 'new_career' ? 'btn-primary' : ''}`}
              onClick={() => setSubType('new_career')}
            >
              {t.addCareerBtn}
            </button>
          </div>

          <input
            className="input"
            placeholder={subType === 'scholarship' ? 'Scholarship Name (e.g., Kanyashree K3, MahaDBT)' : t.careerNameLabel}
            value={vTitle}
            onChange={(e) => setVTitle(e.target.value)}
            required
          />

          <div className="grid-2">
            <input className="input" placeholder="Country (IN, UK, GLOBAL)" value={vCountry} onChange={(e) => setVCountry(e.target.value)} />
            <input className="input" placeholder="State/Region (IN-WB, ALL)" value={vRegion} onChange={(e) => setVRegion(e.target.value)} />
          </div>

          <input
            className="input"
            type="url"
            placeholder="Official Source URL (https://...)"
            value={vSourceUrl}
            onChange={(e) => setVSourceUrl(e.target.value)}
            required
          />

          <textarea
            className="textarea"
            rows={2}
            placeholder={subType === 'scholarship' ? 'Benefit summary (e.g., ₹2,500/month)' : 'What does this career actually do?'}
            value={vBenefitOrSummary}
            onChange={(e) => setVBenefitOrSummary(e.target.value)}
            required
          />

          <input
            className="input"
            placeholder={subType === 'scholarship' ? 'Eligibility (e.g., Class 11–12, income ≤ ₹2.5L)' : 'Key syllabus / steps after 10th'}
            value={vEligibleOrSyllabus}
            onChange={(e) => setVEligibleOrSyllabus(e.target.value)}
          />

          <input className="input" placeholder={t.yourNamePh} value={vName} onChange={(e) => setVName(e.target.value)} />

          <button type="submit" className="btn btn-primary" disabled={vLoading}>
            <Send size={15} /> {vLoading ? t.submittingBtn : t.submitContribBtn}
          </button>
        </form>

        {vSuccess && (
          <div style={{ marginTop: 12, padding: 12, background: 'var(--primary-soft)', borderRadius: 12, color: 'var(--primary-dark)', fontSize: '0.88rem' }}>
            {vSuccess}
          </div>
        )}
      </div>
    </div>
  );
}
