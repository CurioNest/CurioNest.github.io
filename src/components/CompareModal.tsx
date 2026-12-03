import { useEffect, useState } from 'react';
import { X, ArrowRight, Scale } from 'lucide-react';
import type { CareerDetailResponse, LanguageCode, UserLocation } from '../types';
import { UI_TEXT } from '../i18n';
import { translateCareerSummary, translateCareerTitle, translateCategory, translateRouteType } from '../translations/contentI18n';
import { ReadAloudButton } from './ReadAloudButton';
import { apiUrl } from '../utils/api';

interface Props {
  slugs: string[];
  lang: LanguageCode;
  userLocation: UserLocation;
  onClose: () => void;
  onOpenCareer: (slug: string, country: string, region: string) => void;
}

export function CompareModal({ slugs, lang, userLocation, onClose, onOpenCareer }: Props) {
  const t = UI_TEXT[lang];
  const [details, setDetails] = useState<CareerDetailResponse[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slugs.length < 2) return;
    setLoading(true);
    Promise.all(
      slugs.slice(0, 2).map((s) =>
        fetch(apiUrl(`/api/careers/${encodeURIComponent(s)}?country=${userLocation.country}&region=${userLocation.region}`)).then(
          (r) => r.json() as Promise<CareerDetailResponse>
        )
      )
    )
      .then((res) => setDetails(res.filter((d) => Boolean(d?.career))))
      .finally(() => setLoading(false));
  }, [slugs, userLocation.country, userLocation.region]);

  if (slugs.length < 2) return null;

  const speechCompare = details
    .map((d) => {
      const p = d.paths[0];
      return `${translateCareerTitle(d.career.slug, d.career.title, lang, d.career.translations)}. ${translateCareerSummary(d.career.slug, d.career.summary, lang, d.career.translations)}. ${p ? `${p.fee_estimate_local}` : ''}`;
    })
    .join(' ... ');

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 14 }}>
          <h2 className="section-title" style={{ margin: 0 }}>
            <Scale size={20} color="#4f46e5" /> {t.compareTitle}
          </h2>
          <div style={{ display: 'flex', gap: 8 }}>
            {!loading && <ReadAloudButton text={speechCompare} lang={lang} />}
            <button type="button" className="btn btn-sm" onClick={onClose} aria-label="Close">
              <X size={18} />
            </button>
          </div>
        </div>

        {loading ? (
          <div style={{ padding: 28, textAlign: 'center' }}>{t.loadingRoadmap}</div>
        ) : (
          <div className="grid-2">
            {details.map((d) => {
              const p = d.paths[0];
              return (
                <div key={d.career.slug} style={{ border: '1.5px solid var(--border)', borderRadius: 16, padding: 16, background: 'var(--surface-alt)' }}>
                  <span className="pill pill-free" style={{ marginBottom: 6 }}>
                    {translateCategory(d.career.category, lang)}
                  </span>
                  <h3 style={{ margin: '4px 0 8px' }}>
                    {translateCareerTitle(d.career.slug, d.career.title, lang, d.career.translations)}
                  </h3>
                  <p className="muted" style={{ fontSize: '0.86rem', margin: '0 0 12px' }}>
                    {translateCareerSummary(d.career.slug, d.career.summary, lang, d.career.translations)}
                  </p>

                  {p && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.85rem', marginBottom: 12 }}>
                      <div><strong>{t.timeLabel}</strong> ~{Math.round((p.duration_months / 12) * 10) / 10} {t.yearsLabel}</div>
                      <div><strong>{t.costLabel}</strong> {p.fee_estimate_local}</div>
                      <div><strong>Route:</strong> {translateRouteType(p.route_type, lang)}</div>
                      <div><strong>{t.syllabusLabel}</strong> {p.syllabus_focus}</div>
                    </div>
                  )}

                  <div style={{ fontSize: '0.84rem', background: 'var(--surface)', padding: 10, borderRadius: 10, marginBottom: 12 }}>
                    <strong>{t.tryWeekTitle}:</strong> {d.career.try_it_week}
                  </div>

                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => {
                      onClose();
                      onOpenCareer(d.career.slug, userLocation.country, userLocation.region);
                    }}
                  >
                    {t.viewRoadmap} <ArrowRight size={14} />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
