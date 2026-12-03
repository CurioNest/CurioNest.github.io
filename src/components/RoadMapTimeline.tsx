import { Flag, MapPin } from 'lucide-react';
import { UI_TEXT } from '../i18n';
import type { LanguageCode } from '../types';
import { ExplorerBee } from './Mascots';

interface Props {
  steps: string[];
  lang: LanguageCode;
  accentColor?: string;
}

const PIN_COLORS = ['#0d9488', '#2563eb', '#7c3aed', '#d97706', '#e11d48'];

export function RoadMapTimeline({ steps, lang }: Props) {
  const t = UI_TEXT[lang];

  return (
    <div className="road-journey">
      {/* Start Banner */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14, flexWrap: 'wrap', gap: 10 }}>
        <span className="pill pill-free" style={{ fontSize: '0.8rem', padding: '6px 12px' }}>
          <MapPin size={14} /> {t.startPoint}
        </span>
        <ExplorerBee size={46} />
      </div>

      {/* Asphalt Road Spine with Dashed Yellow Centerline & Map Pointers */}
      <div className="road-spine">
        {steps.map((step, idx) => {
          const pinColor = PIN_COLORS[idx % PIN_COLORS.length];
          return (
            <div key={idx} className="road-node">
              <div className="road-pin" style={{ background: pinColor }}>
                <span>{idx + 1}</span>
              </div>
              <div style={{ fontSize: '0.74rem', fontWeight: 800, color: pinColor, textTransform: 'uppercase', marginBottom: 3 }}>
                {t.stepLabel} {idx + 1}
              </div>
              <div style={{ fontSize: '0.92rem', fontWeight: 500 }}>{step}</div>
            </div>
          );
        })}

        {/* Destination Flag Node */}
        <div
          className="road-node"
          style={{
            background: 'linear-gradient(135deg, var(--primary-soft), var(--indigo-soft))',
            borderColor: 'var(--primary)',
          }}
        >
          <div className="road-pin" style={{ background: '#059669' }}>
            <span>★</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, color: 'var(--primary-dark)' }}>
            <Flag size={18} /> {t.goalDestination}
          </div>
        </div>
      </div>
    </div>
  );
}
