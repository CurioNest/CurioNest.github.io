import { useEffect, useState } from 'react';
import { Heart, MessageSquarePlus, ArrowRight, Sparkles } from 'lucide-react';
import type { CareerSummary, CommunityStory, LanguageCode, UserLocation } from '../types';
import { UI_TEXT } from '../i18n';
import { translateCareerTitle, translateCategory } from '../translations/contentI18n';
import { StoryButterfly, CuriousLadybug } from './Mascots';
import { ReadAloudButton } from './ReadAloudButton';
import { apiUrl } from '../utils/api';

interface Props {
  lang: LanguageCode;
  userLocation: UserLocation;
  careers: CareerSummary[];
  likedStories: Set<number>;
  onToggleLikeStory: (id: number) => void;
  onOpenCareer: (slug: string, country: string, region: string) => void;
  onStoryCreated: () => void;
}

export function StoriesView({
  lang,
  userLocation,
  careers,
  likedStories,
  onToggleLikeStory,
  onOpenCareer,
  onStoryCreated,
}: Props) {
  const t = UI_TEXT[lang];
  const [stories, setStories] = useState<CommunityStory[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const [careerSlug, setCareerSlug] = useState('white-hat-hacker-bug-bounty');
  const [authorName, setAuthorName] = useState('');
  const [authorLocation, setAuthorLocation] = useState('');
  const [institution, setInstitution] = useState('');
  const [isEducator, setIsEducator] = useState(false);
  const [background, setBackground] = useState('');
  const [storyText, setStoryText] = useState('');
  const [advice, setAdvice] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [msg, setMsg] = useState('');

  async function loadStories() {
    setLoading(true);
    try {
      const res = await fetch(apiUrl('/api/stories'));
      const data = (await res.json()) as { stories?: CommunityStory[] };
      setStories(data.stories || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStories();
  }, []);

  async function handlePublish(e: React.FormEvent) {
    e.preventDefault();
    if (!storyText.trim()) return;
    setSubmitting(true);
    setMsg('');
    try {
      const res = await fetch(apiUrl('/api/stories'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          career_slug: careerSlug,
          author_name: authorName,
          author_location: authorLocation,
          institution,
          is_educator: isEducator,
          background,
          story: storyText,
          advice_for_10th: advice,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { story?: CommunityStory };
        if (data.story) {
          setStories((prev) => [data.story!, ...prev]);
        }
        setMsg(t.storySubmittedMsg);
        setAuthorName('');
        setAuthorLocation('');
        setInstitution('');
        setIsEducator(false);
        setBackground('');
        setStoryText('');
        setAdvice('');
        setShowForm(false);
        onStoryCreated();
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function handleLikeClick(id: number) {
    const isLiked = likedStories.has(id);
    setStories((prev) =>
      prev.map((s) => (s.id === id ? { ...s, likes_count: Math.max(0, s.likes_count + (isLiked ? -1 : 1)) } : s))
    );
    await onToggleLikeStory(id);
  }

  return (
    <div className="fade-in-up" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <StoryButterfly size={56} className="desktop-only" />
          <div>
            <h2 className="section-title" style={{ marginBottom: 4 }}>
              <Sparkles size={20} color="#ec4899" /> {t.storiesHubTitle}
            </h2>
            <p className="muted" style={{ margin: 0, fontSize: '0.9rem', maxWidth: 650 }}>
              {t.storiesHubSub}
            </p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <ReadAloudButton text={`${t.storiesHubTitle}. ${t.storiesHubSub}`} lang={lang} />
          <button type="button" className="btn btn-primary" onClick={() => setShowForm((v) => !v)}>
            <MessageSquarePlus size={17} /> {t.shareStoryBtn}
          </button>
        </div>
      </div>

      {msg && (
        <div className="card" style={{ background: 'var(--primary-soft)', borderColor: 'var(--primary)', color: 'var(--primary-dark)' }}>
          {msg}
        </div>
      )}

      {showForm && (
        <form onSubmit={handlePublish} className="card fade-in-up" style={{ borderColor: 'var(--primary)', borderWidth: 2 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <CuriousLadybug size={42} className="desktop-only" />
            <h3 style={{ margin: 0 }}>{t.shareStoryHeading}</h3>
          </div>

          <div style={{ marginBottom: 10 }}>
            <label style={{ display: 'block', fontWeight: 700, fontSize: '0.84rem', marginBottom: 4 }}>
              {t.selectCareerLabel}
            </label>
            <select className="select" value={careerSlug} onChange={(e) => setCareerSlug(e.target.value)}>
              {careers.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {translateCareerTitle(c.slug, c.title, lang, c.translations)}
                </option>
              ))}
            </select>
          </div>

          <div className="grid-2" style={{ marginBottom: 10 }}>
            <input className="input" placeholder={t.yourNamePh} value={authorName} onChange={(e) => setAuthorName(e.target.value)} />
            <input className="input" placeholder={t.yourCityPh} value={authorLocation} onChange={(e) => setAuthorLocation(e.target.value)} />
          </div>

          <div className="grid-2" style={{ marginBottom: 10, alignItems: 'center' }}>
            <input
              className="input"
              placeholder={lang === 'bn' ? 'স্কুল / কলেজ / প্রতিষ্ঠান (ঐচ্ছিক)' : lang === 'hi' ? 'स्कूल / कॉलेज / संस्थान (वैकल्पिक)' : 'School / College / Institution (optional)'}
              value={institution}
              onChange={(e) => setInstitution(e.target.value)}
            />
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '0.86rem', fontWeight: 700, cursor: 'pointer' }}>
              <input type="checkbox" checked={isEducator} onChange={(e) => setIsEducator(e.target.checked)} />
              {lang === 'bn' ? 'আমি একজন শিক্ষক / মেন্টর' : lang === 'hi' ? 'मैं एक शिक्षक / मेंटर हूँ' : 'I am a Teacher / Educator / Mentor'}
            </label>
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
            style={{ marginBottom: 12 }}
            placeholder={t.yourAdvicePh}
            value={advice}
            onChange={(e) => setAdvice(e.target.value)}
          />

          <button type="submit" className="btn btn-primary" disabled={submitting}>
            <MessageSquarePlus size={16} /> {submitting ? t.submittingBtn : t.submitStoryBtn}
          </button>
        </form>
      )}

      {loading ? (
        <div className="card">Loading stories...</div>
      ) : (
        <div className="grid-2">
          {stories.map((st, idx) => {
            const isLiked = likedStories.has(st.id);
            return (
              <div
                key={st.id}
                className="colorful-card fade-in-up"
                style={{
                  background: 'var(--surface)',
                  animationDelay: `${Math.min(idx * 40, 300)}ms`,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 12,
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                    <div className="badges-row">
                      <span className="pill pill-niche">
                        {st.career_category ? translateCategory(st.career_category, lang) : 'Career Story'}
                      </span>
                      {Boolean(st.is_educator) && (
                        <span className="pill pill-warn">
                          🎓 {st.institution || 'Educator'}
                        </span>
                      )}
                    </div>
                    <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                      <ReadAloudButton text={`${st.author_name}. ${st.story} ${st.advice_for_10th}`} lang={lang} compact />
                      <button
                        type="button"
                        className={`btn-like ${isLiked ? 'liked heart-pop' : ''}`}
                        onClick={() => handleLikeClick(st.id)}
                      >
                        <Heart size={14} fill={isLiked ? 'currentColor' : 'none'} /> {st.likes_count}
                      </button>
                    </div>
                  </div>

                  {st.career_title && st.career_slug && (
                    <button
                      type="button"
                      onClick={() => onOpenCareer(st.career_slug!, userLocation.country, userLocation.region)}
                      style={{
                        background: 'none',
                        border: 'none',
                        padding: 0,
                        color: 'var(--primary-dark)',
                        fontWeight: 800,
                        fontSize: '0.96rem',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                        marginBottom: 6,
                      }}
                    >
                      {translateCareerTitle(st.career_slug, st.career_title, lang)} <ArrowRight size={14} />
                    </button>
                  )}

                  <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>
                    {st.author_name} • <span className="muted">{st.author_location}</span>
                  </div>
                  <div className="muted" style={{ fontSize: '0.78rem', marginBottom: 8 }}>{st.background}</div>
                  <p style={{ margin: '0 0 10px', fontSize: '0.9rem' }}>{st.story}</p>
                </div>

                <div style={{ background: 'var(--primary-soft)', color: 'var(--primary-dark)', padding: '9px 12px', borderRadius: 12, fontSize: '0.83rem' }}>
                  <strong>{t.advice10Label}</strong> "{st.advice_for_10th}"
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
