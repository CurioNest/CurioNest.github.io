import { useEffect, useState } from 'react';
import { Check, X, ShieldCheck, RefreshCw } from 'lucide-react';
import type { LanguageCode, SubmissionItem } from '../types';
import { UI_TEXT } from '../i18n';
import { WiseOwl } from './Mascots';
import { apiUrl } from '../utils/api';

interface Props {
  lang: LanguageCode;
  onApproved: () => void;
}

export function ReviewQueueView({ lang, onApproved }: Props) {
  const t = UI_TEXT[lang];
  const [items, setItems] = useState<SubmissionItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('pending');
  const [adminToken, setAdminToken] = useState(() => localStorage.getItem('catlas_admin_token') || '');
  const [authError, setAuthError] = useState('');

  async function load() {
    setLoading(true);
    setAuthError('');
    try {
      const url = apiUrl(filterStatus ? `/api/admin/submissions?status=${filterStatus}` : '/api/admin/submissions');
      const res = await fetch(url, {
        headers: adminToken ? { 'X-Admin-Token': adminToken } : undefined,
      });
      if (res.status === 401) {
        setAuthError('Admin token required on this environment. Enter your ADMIN_TOKEN above.');
        setItems([]);
        return;
      }
      const data = (await res.json()) as { submissions?: SubmissionItem[] };
      setItems(data.submissions || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [filterStatus]);

  async function review(id: number, action: 'approve' | 'reject') {
    await fetch(apiUrl(`/api/admin/submissions/${id}/review`), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(adminToken ? { 'X-Admin-Token': adminToken } : {}),
      },
      body: JSON.stringify({ action }),
    });
    await load();
    onApproved();
  }

  return (
    <div className="fade-in-up" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <WiseOwl size={50} />
            <div>
              <h2 className="section-title" style={{ marginBottom: 4 }}>
                <ShieldCheck size={20} color="#0d9488" /> {t.reviewTitle}
              </h2>
              <p className="muted" style={{ margin: 0, fontSize: '0.88rem' }}>{t.reviewSub}</p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <input
              className="input"
              type="password"
              style={{ width: 170 }}
              placeholder="Admin Token (if set)"
              value={adminToken}
              onChange={(e) => {
                setAdminToken(e.target.value);
                localStorage.setItem('catlas_admin_token', e.target.value);
              }}
            />
            <select className="select" style={{ width: 'auto' }} value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
              <option value="pending">{t.pendingOpt}</option>
              <option value="approved">{t.approvedOpt}</option>
              <option value="rejected">{t.rejectedOpt}</option>
              <option value="">{t.allOpt}</option>
            </select>
            <button type="button" className="btn btn-sm" onClick={load}>
              <RefreshCw size={14} /> {t.refreshBtn}
            </button>
          </div>
        </div>
      </div>

      {authError ? (
        <div className="card" style={{ color: 'var(--danger)' }}>{authError}</div>
      ) : loading ? (
        <div className="card">Loading submissions...</div>
      ) : items.length === 0 ? (
        <div className="card muted" style={{ textAlign: 'center', padding: 30 }}>
          No "{filterStatus || 'any'}" submissions yet.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {items.map((item) => (
            <div key={item.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginBottom: 8 }}>
                <div>
                  <div className="badges-row" style={{ marginBottom: 6 }}>
                    <span className="pill pill-niche">{item.submission_type}</span>
                    <span className="pill pill-free">{item.country_code} / {item.region_code}</span>
                    <span className={`pill ${item.status === 'approved' ? 'pill-free' : 'pill-warn'}`}>
                      {item.status}
                    </span>
                  </div>
                  <strong style={{ fontSize: '1.05rem' }}>{item.title}</strong>
                  <div className="muted" style={{ fontSize: '0.82rem' }}>
                    By {item.contributor_name} • Source:{' '}
                    {item.source_url ? (
                      <a href={item.source_url} target="_blank" rel="noreferrer">{item.source_url}</a>
                    ) : (
                      'None provided'
                    )}
                  </div>
                </div>

                {item.status === 'pending' && (
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <button type="button" className="btn btn-primary btn-sm" onClick={() => review(item.id, 'approve')}>
                      <Check size={15} /> {t.approvePublishBtn}
                    </button>
                    <button type="button" className="btn btn-sm" onClick={() => review(item.id, 'reject')}>
                      <X size={15} /> {t.rejectBtn}
                    </button>
                  </div>
                )}
              </div>

              <pre
                style={{
                  background: 'var(--surface-alt)',
                  padding: 12,
                  borderRadius: 10,
                  fontSize: '0.78rem',
                  overflowX: 'auto',
                  margin: 0,
                  maxHeight: 200,
                }}
              >
                {JSON.stringify(item.payload, null, 2)}
              </pre>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
