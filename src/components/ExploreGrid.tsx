import { useEffect, useState } from 'react';
import { BookOpen, ArrowRight, Filter, Sparkles, Heart, Flame, Bookmark, Scale } from 'lucide-react';
import type { CareerSummary, LanguageCode, UserLocation } from '../types';
import { UI_TEXT } from '../i18n';
import {
  translateCareerSummary,
  translateCareerTitle,
  translateCategory,
} from '../translations/contentI18n';
import { getCategoryStyle } from '../utils/categoryTheme';
import { WiseOwl } from './Mascots';
import { ReadAloudButton } from './ReadAloudButton';

interface Props {
  lang: LanguageCode;
  darkMode: boolean;
  userLocation: UserLocation;
  careers: CareerSummary[];
  categories: Array<{ category: string; count: number }>;
  likedCareers: Set<string>;
  savedCareers: Set<string>;
  compareSlugs: string[];
  globalQuery: string;
  earnOnly: boolean;
  onToggleEarnOnly: () => void;
  onChangeGlobalQuery: (q: string) => void;
  onToggleLikeCareer: (slug: string) => void;
  onToggleSaveCareer: (slug: string) => void;
  onToggleCompare: (slug: string) => void;
  onOpenCareer: (slug: string, country: string, region: string) => void;
  onGoToContribute: (prefillTitle?: string) => void;
}

export function ExploreGrid({
  lang,
  darkMode,
  userLocation,
  careers,
  categories,
  likedCareers,
  savedCareers,
  compareSlugs,
  globalQuery,
  earnOnly,
  onToggleEarnOnly,
  onChangeGlobalQuery,
  onToggleLikeCareer,
  onToggleSaveCareer,
  onToggleCompare,
  onOpenCareer,
  onGoToContribute,
}: Props) {
  const t = UI_TEXT[lang];
  const [selectedCategory, setSelectedCategory] = useState('');
  const [nicheOnly, setNicheOnly] = useState(false);
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [freeLowOnly, setFreeLowOnly] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);
  const [sortByLikes, setSortByLikes] = useState(true);
  const PAGE_SIZE = 24;
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [globalQuery, selectedCategory, nicheOnly, remoteOnly, earnOnly, freeLowOnly, savedOnly, sortByLikes]);

  const filtered = careers
    .filter((c) => {
      if (selectedCategory && c.category !== selectedCategory) return false;
      if (nicheOnly && !c.is_niche) return false;
      if (remoteOnly && !c.remote_friendly) return false;
      if (earnOnly && !c.earn_while_learn) return false;
      if (savedOnly && !savedCareers.has(c.slug)) return false;
      if (freeLowOnly && !c.cost_tiers?.some((ct) => ct === 'free' || ct === 'low_govt')) return false;
      if (globalQuery.trim()) {
        const q = globalQuery.trim().toLowerCase();
        const localTitle = translateCareerTitle(c.slug, c.title, lang, c.translations).toLowerCase();
        const hay = `${c.title} ${localTitle} ${c.category} ${c.summary} ${c.interest_tags.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    })
    .sort((a, b) => (sortByLikes ? (b.likes_count || 0) - (a.likes_count || 0) : 0));

  return (
    <div className="fade-in-up" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="card">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', marginBottom: 12 }}>
          <WiseOwl size={44} className="desktop-only" />
          <select
            className="select"
            style={{ width: 'auto', minWidth: 220, flex: '1 1 220px' }}
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="">{t.allCategories} ({careers.length})</option>
            {categories.map((cat) => (
              <option key={cat.category} value={cat.category}>
                {translateCategory(cat.category, lang)} ({cat.count})
              </option>
            ))}
          </select>

          {globalQuery && (
            <button type="button" className="btn btn-sm" onClick={() => onChangeGlobalQuery('')}>
              <i className="fa-solid fa-xmark" /> "{globalQuery}"
            </button>
          )}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
          <span className="muted" style={{ fontSize: '0.84rem', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <Filter size={14} /> {t.filtersLabel}
          </span>
          <button
            type="button"
            className={`btn btn-sm ${sortByLikes ? 'btn-primary' : ''}`}
            onClick={() => setSortByLikes((v) => !v)}
          >
            <Flame size={14} /> {sortByLikes ? t.sortLikes : t.sortDefault}
          </button>
          <button
            type="button"
            className={`btn btn-sm ${nicheOnly ? 'btn-indigo' : ''}`}
            onClick={() => setNicheOnly((v) => !v)}
          >
            {t.filterNiche} ({careers.filter((c) => c.is_niche).length})
          </button>
          <button
            type="button"
            className={`btn btn-sm ${freeLowOnly ? 'btn-primary' : ''}`}
            onClick={() => setFreeLowOnly((v) => !v)}
          >
            {t.filterFreeLow}
          </button>
          <button
            type="button"
            className={`btn btn-sm ${remoteOnly ? 'btn-primary' : ''}`}
            onClick={() => setRemoteOnly((v) => !v)}
          >
            {t.filterRemote}
          </button>
          <button
            type="button"
            className={`btn btn-sm ${earnOnly ? 'btn-saffron' : ''}`}
            onClick={onToggleEarnOnly}
          >
            <i className="fa-solid fa-coins" /> {lang === 'bn' ? 'আয়-সহ পড়াশোনা' : lang === 'hi' ? 'पढ़ाई के साथ कमाई' : 'Earn While Learning'}
          </button>
          <button
            type="button"
            className={`btn btn-sm ${savedOnly ? 'btn-indigo' : ''}`}
            onClick={() => setSavedOnly((v) => !v)}
          >
            <Bookmark size={13} /> {t.savedFilterBtn} ({savedCareers.size})
          </button>
          <span className="muted" style={{ marginLeft: 'auto', fontSize: '0.84rem' }}>
            {t.showingOf} <strong>{filtered.length}</strong> / {careers.length}
          </span>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 36 }}>
          <h3 style={{ marginTop: 0 }}>"{globalQuery}" {t.emptyAtlasTitle}</h3>
          <p className="muted">{t.emptyAtlasSub}</p>
          <button type="button" className="btn btn-indigo" onClick={() => onGoToContribute(globalQuery)}>
            <Sparkles size={16} /> {t.draftWithAiBtn}: "{globalQuery}"
          </button>
        </div>
      ) : (
        <>
          <div className="grid-3">
            {filtered.slice(0, visibleCount).map((c, idx) => {
            const st = getCategoryStyle(c.category);
            const isLiked = likedCareers.has(c.slug);
            const isSaved = savedCareers.has(c.slug);
            const isComparing = compareSlugs.includes(c.slug);
            const localTitle = translateCareerTitle(c.slug, c.title, lang, c.translations);
            const localSummary = translateCareerSummary(c.slug, c.summary, lang, c.translations);

            return (
              <div
                key={c.slug}
                className="colorful-card career-card fade-in-up"
                style={{
                  background: darkMode ? st.darkGradient : st.gradient,
                  borderColor: st.accent,
                  animationDelay: `${Math.min(idx * 25, 280)}ms`,
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, marginBottom: 8 }}>
                    <span className="pill" style={{ background: st.badgeBg, color: st.badgeText }}>
                      <i className={st.faIcon} /> {translateCategory(c.category, lang)}
                    </span>
                    <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
                      <ReadAloudButton text={`${localTitle}. ${localSummary}`} lang={lang} compact />
                      <button
                        type="button"
                        className={`btn-like ${isLiked ? 'liked heart-pop' : ''}`}
                        onClick={() => onToggleLikeCareer(c.slug)}
                        aria-label={`Like ${c.title}`}
                      >
                        <Heart size={14} fill={isLiked ? 'currentColor' : 'none'} /> {c.likes_count}
                      </button>
                    </div>
                  </div>

                  <h3 style={{ margin: '0 0 6px', fontSize: '1.08rem' }}>{localTitle}</h3>
                  <p className="muted" style={{ margin: '0 0 10px', fontSize: '0.86rem' }}>{localSummary}</p>
                  {c.paths_preview && c.paths_preview[0] && (
                    <div style={{ fontSize: '0.8rem', background: 'var(--surface-glass)', padding: '7px 10px', borderRadius: 10 }}>
                      <strong>{t.sampleCost}</strong> {c.paths_preview[0].fee_estimate_local}
                    </div>
                  )}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6, flexWrap: 'wrap', paddingTop: 8 }}>
                  <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                    <button
                      type="button"
                      className={`btn btn-sm ${isSaved ? 'btn-primary' : ''}`}
                      onClick={() => onToggleSaveCareer(c.slug)}
                      title={t.saveBtn}
                    >
                      <Bookmark size={13} fill={isSaved ? 'currentColor' : 'none'} />
                    </button>
                    <button
                      type="button"
                      className={`btn btn-sm ${isComparing ? 'btn-indigo' : ''}`}
                      onClick={() => onToggleCompare(c.slug)}
                      title={t.compareBtn}
                    >
                      <Scale size={13} />
                    </button>
                    <span className="muted" style={{ fontSize: '0.78rem', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <BookOpen size={13} /> {c.resource_count}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => onOpenCareer(c.slug, userLocation.country, userLocation.region)}
                  >
                    {t.viewRoadmap} <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            );
          })}
          </div>
          {visibleCount < filtered.length && (
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: 22 }}>
              <button
                type="button"
                className="btn btn-indigo"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
              >
                {lang === 'bn'
                  ? `আরও দেখুন (+${Math.min(PAGE_SIZE, filtered.length - visibleCount)}টি, বাকি ${filtered.length - visibleCount}টি)`
                  : lang === 'hi'
                    ? `और देखें (+${Math.min(PAGE_SIZE, filtered.length - visibleCount)}, शेष ${filtered.length - visibleCount})`
                    : `Show More (+${Math.min(PAGE_SIZE, filtered.length - visibleCount)}, ${filtered.length - visibleCount} more)`}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
