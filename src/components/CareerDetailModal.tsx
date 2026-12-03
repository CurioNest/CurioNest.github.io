import { useEffect, useState } from 'react';
import {
  X,
  Clock,
  Wallet,
  BookOpen,
  ExternalLink,
  Award,
  Printer,
  Share2,
  Lightbulb,
  AlertTriangle,
  MessageSquarePlus,
  Heart,
  MapPin,
  Bookmark,
  Send,
  ShieldAlert,
} from 'lucide-react';
import type { CareerDetailResponse, CommunityStory, LanguageCode } from '../types';
import { UI_TEXT } from '../i18n';
import {
  translateCareerSummary,
  translateCareerTitle,
  translateCategory,
  translateRouteType,
  translateScholarshipBenefit,
  translateScholarshipName,
} from '../translations/contentI18n';
import { getCategoryStyle } from '../utils/categoryTheme';
import { getDeepCareerText } from '../translations/careerDeepI18n';
import {
  buildParentShareMessage,
  openTelegramShare,
  openWhatsAppShare,
  openXShare,
  triggerNativeShare,
} from '../utils/share';
import { stopSpeaking } from '../utils/speech';
import { apiUrl } from '../utils/api';
import { CuriousLadybug, WiseOwl } from './Mascots';
import { RoadMapTimeline } from './RoadMapTimeline';
import { ReadAloudButton } from './ReadAloudButton';

interface Props {
  detail: CareerDetailResponse | null;
  loading: boolean;
  lang: LanguageCode;
  likedCareers: Set<string>;
  savedCareers: Set<string>;
  likedStories: Set<number>;
  onToggleLikeCareer: (slug: string) => void;
  onToggleSaveCareer: (slug: string) => void;
  onToggleLikeStory: (id: number) => void;
  onClose: () => void;
  onStorySubmitted: () => void;
}

export function CareerDetailModal({
  detail,
  loading,
  lang,
  likedCareers,
  savedCareers,
  likedStories,
  onToggleLikeCareer,
  onToggleSaveCareer,
  onToggleLikeStory,
  onClose,
  onStorySubmitted,
}: Props) {
  const t = UI_TEXT[lang];
  const [copied, setCopied] = useState(false);
  const [copiedParent, setCopiedParent] = useState(false);
  const [showStoryForm, setShowStoryForm] = useState(false);
  const [localStories, setLocalStories] = useState<CommunityStory[]>([]);
  const [authorName, setAuthorName] = useState('');
  const [authorLocation, setAuthorLocation] = useState('');
  const [background, setBackground] = useState('');
  const [storyText, setStoryText] = useState('');
  const [advice, setAdvice] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitMsg, setSubmitMsg] = useState('');
  const [tasteDone, setTasteDone] = useState<number[]>([]);

  useEffect(() => {
    setLocalStories(detail?.stories || []);
    if (detail?.career.slug) {
      try {
        setTasteDone(JSON.parse(localStorage.getItem(`catlas_taste_${detail.career.slug}`) || '[]'));
      } catch {
        setTasteDone([]);
      }
    }
    return () => stopSpeaking();
  }, [detail]);

  function toggleTasteStep(idx: number) {
    if (!detail) return;
    const next = tasteDone.includes(idx) ? tasteDone.filter((x) => x !== idx) : [...tasteDone, idx];
    setTasteDone(next);
    localStorage.setItem(`catlas_taste_${detail.career.slug}`, JSON.stringify(next));
  }

  if (!loading && !detail) return null;

  function copyLink() {
    if (!detail) return;
    const url = `${window.location.origin}/?career=${detail.career.slug}`;
    navigator.clipboard?.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function copyParentGuide() {
    if (!detail) return;
    const msg = buildParentShareMessage(detail, lang);
    navigator.clipboard?.writeText(msg);
    setCopiedParent(true);
    setTimeout(() => setCopiedParent(false), 2200);
  }

  async function handleNativeShare() {
    if (!detail) return;
    const msg = buildParentShareMessage(detail, lang);
    const url = `${window.location.origin}/?career=${detail.career.slug}`;
    const ok = await triggerNativeShare(detail.career.title, msg, url);
    if (!ok) {
      openWhatsAppShare(msg);
    }
  }

  async function handleSubmitStory(e: React.FormEvent) {
    e.preventDefault();
    if (!detail || !storyText.trim()) return;
    setSubmitting(true);
    setSubmitMsg('');
    try {
      const res = await fetch(apiUrl('/api/stories'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          career_slug: detail.career.slug,
          author_name: authorName || 'Anonymous Mentor',
          author_location: authorLocation || 'Global',
          background: background || 'Practitioner',
          story: storyText,
          advice_for_10th: advice || 'Stay curious and start small!',
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { story?: CommunityStory };
        if (data.story) {
          setLocalStories((prev) => [data.story!, ...prev]);
        }
        setSubmitMsg(t.storySubmittedMsg);
        setStoryText('');
        setAdvice('');
        setShowStoryForm(false);
        onStorySubmitted();
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function handleStoryLike(id: number) {
    const isLiked = likedStories.has(id);
    setLocalStories((prev) =>
      prev.map((s) => (s.id === id ? { ...s, likes_count: Math.max(0, s.likes_count + (isLiked ? -1 : 1)) } : s))
    );
    await onToggleLikeStory(id);
  }

  const careerLiked = detail ? likedCareers.has(detail.career.slug) : false;
  const careerSaved = detail ? savedCareers.has(detail.career.slug) : false;
  const style = detail ? getCategoryStyle(detail.career.category) : null;

  const politeGreeting =
    lang === 'bn'
      ? 'নমস্কার! চলুন জেনে নেওয়া যাক এই ক্যারিয়ার সম্পর্কে:'
      : lang === 'hi'
        ? 'नमस्ते! आइए इस करियर के बारे में जानते हैं:'
        : 'Hello! Let us explore this career together:';

  const deepText = detail
    ? getDeepCareerText(detail.career.slug, lang, {
        daily_reality: detail.career.daily_reality,
        try_it_week: detail.career.try_it_week,
        myths_vs_facts: detail.career.myths_vs_facts,
      })
    : null;

  const fullSpeechText = detail && deepText
    ? [
        politeGreeting,
        translateCareerTitle(detail.career.slug, detail.career.title, lang, detail.career.translations),
        translateCareerSummary(detail.career.slug, detail.career.summary, lang, detail.career.translations),
        detail.paths[0]
          ? `${t.timeLabel} ${Math.round((detail.paths[0].duration_months / 12) * 10) / 10} ${t.yearsLabel}. ${t.costLabel} ${detail.paths[0].fee_estimate_local}.`
          : '',
        `${t.dailyRealityTitle}: ${deepText.daily_reality}`,
        `${t.tryWeekTitle}: ${deepText.try_it_week}`,
        detail.scholarships[0]
          ? `${t.scholarshipsModalTitle}: ${translateScholarshipName(detail.scholarships[0].name, lang)}. ${translateScholarshipBenefit(detail.scholarships[0].name, detail.scholarships[0].benefit_summary, lang)}`
          : '',
      ]
        .filter(Boolean)
        .join(' ')
    : '';

  function handlePrintCareerModal() {
    document.body.classList.add('print-modal-only');
    const cleanup = () => {
      document.body.classList.remove('print-modal-only');
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    window.print();
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        {loading || !detail ? (
          <div style={{ padding: 36, textAlign: 'center' }}>
            <WiseOwl size={64} />
            <div style={{ marginTop: 10 }}>{t.loadingRoadmap}</div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div
              className="print-only"
              style={{
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: '1.5px solid #cbd5e1',
                paddingBottom: 8,
                marginBottom: 4,
                fontSize: '0.8rem',
                color: '#475569',
              }}
            >
              <strong>CurioNest — Verified Career Roadmap, Syllabus & Scholarships</strong>
              <span>https://curionest.github.io/</span>
            </div>

            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
              <div>
                <div className="badges-row" style={{ marginBottom: 8 }}>
                  <span className="pill" style={{ background: style?.badgeBg, color: style?.badgeText }}>
                    {style?.emoji} {translateCategory(detail.career.category, lang)}
                  </span>
                  {detail.career.is_niche && <span className="pill pill-niche">{t.nicheBadge}</span>}
                  {detail.career.remote_friendly && <span className="pill pill-warn">{t.remoteBadge}</span>}
                </div>
                <h2 style={{ margin: '0 0 6px', fontSize: '1.45rem' }}>
                  {translateCareerTitle(detail.career.slug, detail.career.title, lang, detail.career.translations)}
                </h2>
                <p className="muted" style={{ margin: 0 }}>
                  {translateCareerSummary(detail.career.slug, detail.career.summary, lang, detail.career.translations)}
                </p>
              </div>
              <button type="button" className="btn btn-sm no-print" onClick={onClose} aria-label="Close">
                <X size={18} />
              </button>
            </div>

            {/* Primary Student Actions + Read Aloud + Parent/Social Share */}
            <div className="no-print" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                <ReadAloudButton text={fullSpeechText} lang={lang} />
                <button
                  type="button"
                  className={`btn-like ${careerLiked ? 'liked heart-pop' : ''}`}
                  onClick={() => onToggleLikeCareer(detail.career.slug)}
                >
                  <Heart size={15} fill={careerLiked ? 'currentColor' : 'none'} /> {detail.career.likes_count} {t.likesLabel}
                </button>
                <button
                  type="button"
                  className={`btn btn-sm ${careerSaved ? 'btn-primary' : ''}`}
                  onClick={() => onToggleSaveCareer(detail.career.slug)}
                >
                  <Bookmark size={14} fill={careerSaved ? 'currentColor' : 'none'} /> {careerSaved ? t.savedBtn : t.saveBtn}
                </button>
                <button type="button" className="btn btn-sm" onClick={handlePrintCareerModal}>
                  <Printer size={14} /> {t.printPdf}
                </button>
                <button type="button" className="btn btn-indigo btn-sm" onClick={() => setShowStoryForm((v) => !v)}>
                  <MessageSquarePlus size={14} /> {t.shareStoryBtn}
                </button>
              </div>

              {/* Share to Parents & Social Strip */}
              <div
                style={{
                  background: 'var(--surface-alt)',
                  borderRadius: 14,
                  padding: '10px 12px',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 8,
                  alignItems: 'center',
                }}
              >
                <strong style={{ fontSize: '0.82rem', marginRight: 4 }}>{t.shareParentsBtn}:</strong>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => openWhatsAppShare(buildParentShareMessage(detail, lang))}
                >
                  <Send size={13} /> {t.shareWhatsApp}
                </button>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() =>
                    openTelegramShare(
                      `${window.location.origin}/?career=${detail.career.slug}`,
                      buildParentShareMessage(detail, lang)
                    )
                  }
                >
                  {t.shareTelegram}
                </button>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => openXShare(buildParentShareMessage(detail, lang).slice(0, 260))}
                >
                  {t.shareX}
                </button>
                <button type="button" className="btn btn-sm" onClick={copyParentGuide}>
                  <Share2 size={13} /> {copiedParent ? t.parentSummaryCopied : t.copyParentSummary}
                </button>
                <button type="button" className="btn btn-sm" onClick={handleNativeShare}>
                  {t.nativeShareBtn}
                </button>
                <button type="button" className="btn btn-sm" onClick={copyLink}>
                  {copied ? t.linkCopied : t.shareLink}
                </button>
              </div>
            </div>

            {/* Reality + Interactive 7-Day Career Taste Test */}
            <div className="grid-2">
              <div style={{ background: 'var(--surface-alt)', borderRadius: 14, padding: 15 }}>
                <strong style={{ display: 'block', marginBottom: 6 }}>{t.dailyRealityTitle}</strong>
                <div style={{ fontSize: '0.9rem' }}>{deepText?.daily_reality}</div>
              </div>
              <div style={{ background: 'var(--primary-soft)', border: '1.5px solid var(--primary)', borderRadius: 14, padding: 15 }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 8 }}>
                  <CuriousLadybug size={42} className="desktop-only" />
                  <strong style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--primary-dark)' }}>
                    <Lightbulb size={17} /> {t.tryWeekTitle} ({tasteDone.length}/{deepText?.taste_steps.length || 3})
                  </strong>
                </div>
                <div style={{ fontSize: '0.86rem', marginBottom: 8 }}>{deepText?.try_it_week}</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                  {(deepText?.taste_steps || []).map((stepText, idx) => {
                    const done = tasteDone.includes(idx);
                    return (
                      <button
                        type="button"
                        key={idx}
                        onClick={() => toggleTasteStep(idx)}
                        style={{
                          textAlign: 'left',
                          border: '1px solid var(--border)',
                          borderRadius: 10,
                          padding: '6px 10px',
                          background: done ? 'var(--surface)' : 'rgba(255,255,255,0.65)',
                          color: 'var(--ink)',
                          fontSize: '0.81rem',
                          cursor: 'pointer',
                          fontWeight: done ? 700 : 500,
                        }}
                      >
                        {done ? '☑ ' : '☐ '}
                        {stepText}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Myths vs Facts */}
            {deepText && deepText.myths_vs_facts.length > 0 && (
              <div>
                <h3 className="section-title">
                  <AlertTriangle size={18} color="#d97706" /> {t.mythsFactsTitle}
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {deepText.myths_vs_facts.map((m, i) => (
                    <div key={i} style={{ border: '1px solid var(--border)', borderRadius: 12, padding: 12, fontSize: '0.9rem', background: 'var(--surface-alt)' }}>
                      <div style={{ color: 'var(--danger)' }}>
                        <strong>{t.mythLabel}</strong> {m.myth}
                      </div>
                      <div style={{ color: 'var(--primary-dark)', marginTop: 4 }}>
                        <strong>{t.factLabel}</strong> {m.fact}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Real Winding Road + Map Pointer Roadmaps */}
            <div>
              <h3 className="section-title" style={{ marginBottom: 4 }}>
                <MapPin size={19} color="#0d9488" /> {t.roadmapTitle}
              </h3>
              <p className="muted" style={{ marginTop: 0, fontSize: '0.86rem' }}>{t.roadmapSub}</p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                {detail.paths.map((p, idx) => (
                  <div key={idx} style={{ border: '1.5px solid var(--border)', borderRadius: 18, padding: 14 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
                      <strong style={{ fontSize: '1.02rem', color: 'var(--primary-dark)' }}>{p.route_title}</strong>
                      <div className="badges-row">
                        <span className="pill pill-free">{p.region_code === 'ALL' ? p.country_code : p.region_code}</span>
                        <span className="pill pill-niche">{translateRouteType(p.route_type, lang)}</span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, fontSize: '0.85rem', marginBottom: 10 }} className="muted">
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                        <Clock size={15} /> <strong>{t.timeLabel}</strong> ~{Math.round((p.duration_months / 12) * 10) / 10} {t.yearsLabel} ({p.duration_months} {t.monthsLabel})
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                        <Wallet size={15} /> <strong>{t.costLabel}</strong> {p.fee_estimate_local}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.86rem', background: 'var(--surface-alt)', padding: '9px 12px', borderRadius: 10, marginBottom: 12 }}>
                      <strong>{t.syllabusLabel}</strong> {p.syllabus_focus}
                    </div>

                    <RoadMapTimeline steps={p.steps} lang={lang} />
                  </div>
                ))}
              </div>
            </div>

            {/* 100% Free Study Links */}
            <div>
              <h3 className="section-title">
                <BookOpen size={18} color="#0d9488" /> {t.freeStudyTitle}
              </h3>
              <div className="grid-2">
                {detail.resources.map((r, i) => (
                  <a
                    key={i}
                    href={r.url}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      textDecoration: 'none',
                      color: 'inherit',
                      border: '1px solid var(--border)',
                      borderRadius: 12,
                      padding: 12,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 4,
                      background: 'var(--surface-alt)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className="pill pill-free">{r.stage_label}</span>
                      <span style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--primary-dark)' }}>{r.cost_type}</span>
                    </div>
                    <strong style={{ fontSize: '0.93rem', marginTop: 4, display: 'flex', alignItems: 'center', gap: 5 }}>
                      {r.title} <ExternalLink size={13} />
                    </strong>
                    <span className="muted" style={{ fontSize: '0.8rem' }}>
                      {r.provider} • {r.language} • {r.resource_type}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* Scam Alert + Scholarships */}
            <div style={{ background: 'var(--accent-soft)', border: '1px solid #f59e0b', borderRadius: 12, padding: 12, fontSize: '0.84rem' }}>
              <strong style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                <ShieldAlert size={16} color="#b45309" /> {t.scamAlertTitle}
              </strong>
              <span>{t.scamAlertBody}</span>
            </div>

            {detail.scholarships.length > 0 && (
              <div>
                <h3 className="section-title">
                  <Award size={18} color="#d97706" /> {t.scholarshipsModalTitle}
                </h3>
                <div className="grid-2">
                  {detail.scholarships.map((s) => (
                    <div key={s.id} style={{ border: '1px solid var(--border)', borderRadius: 12, padding: 12 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 6, alignItems: 'center' }}>
                        <strong style={{ fontSize: '0.92rem' }}>{translateScholarshipName(s.name, lang)}</strong>
                        <div style={{ display: 'flex', gap: 4, flexShrink: 0 }}>
                          <span className="pill pill-warn">{s.region_code === 'ALL' ? s.country_code : s.region_code}</span>
                          <span className={`pill ${s.funding_type === 'non_govt' ? 'pill-niche' : 'pill-free'}`}>
                            {s.funding_type === 'non_govt' ? 'Non-Govt' : 'Govt'}
                          </span>
                        </div>
                      </div>
                      <p className="muted" style={{ fontSize: '0.82rem', margin: '6px 0' }}>
                        {translateScholarshipBenefit(s.name, s.benefit_summary, lang)}
                      </p>
                      <a href={s.official_url} target="_blank" rel="noreferrer" style={{ fontSize: '0.82rem', fontWeight: 700 }}>
                        {t.officialPortal}
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Community Stories + Like Buttons */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
                <h3 className="section-title" style={{ margin: 0 }}>{t.storiesModalTitle} ({localStories.length})</h3>
                <button type="button" className="btn btn-indigo btn-sm no-print" onClick={() => setShowStoryForm((v) => !v)}>
                  <MessageSquarePlus size={14} /> {t.shareStoryBtn}
                </button>
              </div>

              {submitMsg && (
                <div style={{ marginBottom: 10, padding: 10, borderRadius: 10, background: 'var(--primary-soft)', color: 'var(--primary-dark)', fontSize: '0.86rem' }}>
                  {submitMsg}
                </div>
              )}

              {showStoryForm && (
                <form onSubmit={handleSubmitStory} style={{ border: '1.5px dashed var(--primary)', borderRadius: 14, padding: 16, marginBottom: 12 }}>
                  <h4 style={{ margin: '0 0 10px' }}>{t.shareStoryHeading}</h4>
                  <div className="grid-2" style={{ marginBottom: 10 }}>
                    <input className="input" placeholder={t.yourNamePh} value={authorName} onChange={(e) => setAuthorName(e.target.value)} />
                    <input className="input" placeholder={t.yourCityPh} value={authorLocation} onChange={(e) => setAuthorLocation(e.target.value)} />
                  </div>
                  <input
                    className="input"
                    style={{ marginBottom: 10 }}
                    placeholder={t.yourBgPh}
                    value={background}
                    onChange={(e) => setBackground(e.target.value)}
                  />
                  <textarea
                    className="textarea"
                    rows={3}
                    style={{ marginBottom: 10 }}
                    placeholder={t.yourStoryPh}
                    value={storyText}
                    onChange={(e) => setStoryText(e.target.value)}
                    required
                  />
                  <input
                    className="input"
                    style={{ marginBottom: 10 }}
                    placeholder={t.yourAdvicePh}
                    value={advice}
                    onChange={(e) => setAdvice(e.target.value)}
                  />
                  <button type="submit" className="btn btn-primary btn-sm" disabled={submitting}>
                    {submitting ? t.submittingBtn : t.submitStoryBtn}
                  </button>
                </form>
              )}

              {localStories.map((st) => {
                const stLiked = likedStories.has(st.id);
                return (
                  <div key={st.id} style={{ background: 'var(--surface-alt)', border: '1px solid var(--border)', borderRadius: 14, padding: 14, marginBottom: 10 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                      <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>
                        {st.author_name} — <span className="muted">{st.author_location} ({st.background})</span>
                      </div>
                      <div className="no-print" style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                        <ReadAloudButton text={`${st.author_name}. ${st.story} ${st.advice_for_10th}`} lang={lang} compact />
                        <button
                          type="button"
                          className={`btn-like ${stLiked ? 'liked heart-pop' : ''}`}
                          onClick={() => handleStoryLike(st.id)}
                        >
                          <Heart size={13} fill={stLiked ? 'currentColor' : 'none'} /> {st.likes_count}
                        </button>
                      </div>
                    </div>
                    <p style={{ margin: '6px 0', fontSize: '0.89rem' }}>{st.story}</p>
                    <div style={{ fontSize: '0.84rem', color: 'var(--primary-dark)' }}>
                      <strong>{t.advice10Label}</strong> "{st.advice_for_10th}"
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
