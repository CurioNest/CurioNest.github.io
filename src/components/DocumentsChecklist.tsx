import { useState } from 'react';
import { ShieldAlert, FileCheck2, PhoneCall, ExternalLink } from 'lucide-react';
import type { LanguageCode } from '../types';
import { UI_TEXT } from '../i18n';

interface Props {
  lang: LanguageCode;
}

export function DocumentsChecklist({ lang }: Props) {
  const t = UI_TEXT[lang];
  const docs = [
    { id: 'marksheet10', label: t.doc10Marksheet },
    { id: 'aadhaar', label: t.docAadhaar },
    { id: 'income', label: t.docIncome },
    { id: 'domicile', label: t.docDomicile },
    { id: 'caste', label: t.docCaste },
    { id: 'bank', label: t.docBank },
  ];

  const [checked, setChecked] = useState<Set<string>>(() => {
    try {
      return new Set(JSON.parse(localStorage.getItem('catlas_docs_checked') || '[]'));
    } catch {
      return new Set();
    }
  });

  function toggleDoc(id: string) {
    const next = new Set(checked);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setChecked(next);
    localStorage.setItem('catlas_docs_checked', JSON.stringify([...next]));
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Scam & Debt Trap Alert */}
      <div className="card" style={{ background: 'var(--accent-soft)', borderColor: '#f59e0b' }}>
        <strong style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <ShieldAlert size={18} color="#b45309" /> {t.scamAlertTitle}
        </strong>
        <div style={{ fontSize: '0.88rem' }}>{t.scamAlertBody}</div>
      </div>

      {/* Interactive Document Checklist */}
      <div className="card">
        <h3 className="section-title" style={{ marginBottom: 4 }}>
          <FileCheck2 size={19} color="#0d9488" /> {t.docsChecklistTitle} ({checked.size}/{docs.length})
        </h3>
        <p className="muted" style={{ marginTop: 0, fontSize: '0.86rem' }}>{t.docsChecklistSub}</p>
        <div className="grid-2">
          {docs.map((d) => {
            const isDone = checked.has(d.id);
            return (
              <button
                type="button"
                key={d.id}
                onClick={() => toggleDoc(d.id)}
                className={`choice-card ${isDone ? 'selected' : ''}`}
                style={{ display: 'flex', alignItems: 'center', gap: 10 }}
              >
                <span style={{ fontSize: '1.05rem' }}>{isDone ? '☑' : '☐'}</span>
                <span>{d.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Free Official Helplines & Aptitude Portal */}
      <div className="card" style={{ background: 'var(--primary-soft)', borderColor: 'var(--primary)' }}>
        <h3 className="section-title" style={{ marginBottom: 4 }}>
          <PhoneCall size={18} color="#0f766e" /> {t.supportTitle}
        </h3>
        <p className="muted" style={{ marginTop: 0, fontSize: '0.86rem' }}>{t.supportSub}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <a href="tel:14416" className="btn btn-primary btn-sm" style={{ textDecoration: 'none' }}>
            <PhoneCall size={14} /> {t.helplineStress}
          </a>
          <a
            href="https://tamanna.ncert.gov.in"
            target="_blank"
            rel="noreferrer"
            className="btn btn-sm"
            style={{ textDecoration: 'none' }}
          >
            {t.aptitudePortal} <ExternalLink size={13} />
          </a>
        </div>
      </div>
    </div>
  );
}
