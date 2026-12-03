import { useEffect, useState } from 'react';
import {
  Sparkles,
  Grid,
  Award,
  PlusCircle,
  ShieldCheck,
  Moon,
  Sun,
  BookHeart,
  Scale,
  X,
  GraduationCap,
  WifiOff,
  MapPin,
} from 'lucide-react';
import type { CareerDetailResponse, CareerSummary, LanguageCode, UserLocation } from './types';
import { UI_TEXT } from './i18n';
import { INDIA_STATES_AND_UTS, fromLocationKey, resolveGeoToUserLocation, toLocationKey } from './data/regions';
import { apiUrl } from './utils/api';
import { DiscoveryWizard } from './components/DiscoveryWizard';
import { ExploreGrid } from './components/ExploreGrid';
import { CareerDetailModal } from './components/CareerDetailModal';
import { ScholarshipsView } from './components/ScholarshipsView';
import { StoriesView } from './components/StoriesView';
import { ContributeView } from './components/ContributeView';
import { ReviewQueueView } from './components/ReviewQueueView';
import { CompareModal } from './components/CompareModal';
import { HowToGuide } from './components/HowToGuide';
import { TeacherToolkitView } from './components/TeacherToolkitView';
import { CuriousMonkey, SmartSquirrel, WiseTortoise } from './components/Mascots';

type Tab = 'finder' | 'explore' | 'scholarships' | 'stories' | 'contribute' | 'review' | 'teacher';

export function App() {
  const [tab, setTab] = useState<Tab>('finder');
  const [lang, setLang] = useState<LanguageCode>('en');
  const [darkMode, setDarkMode] = useState<boolean>(() => localStorage.getItem('catlas_theme') === 'dark');
  const [globalQuery, setGlobalQuery] = useState('');
  const [earnOnly, setEarnOnly] = useState(false);
  const [isOnline, setIsOnline] = useState(() => (typeof navigator !== 'undefined' ? navigator.onLine : true));

  const [likedCareers, setLikedCareers] = useState<Set<string>>(() => {
    try {
      return new Set(JSON.parse(localStorage.getItem('catlas_liked_careers') || '[]'));
    } catch {
      return new Set();
    }
  });

  const [savedCareers, setSavedCareers] = useState<Set<string>>(() => {
    try {
      return new Set(JSON.parse(localStorage.getItem('catlas_saved_careers') || '[]'));
    } catch {
      return new Set();
    }
  });

  const [likedStories, setLikedStories] = useState<Set<number>>(() => {
    try {
      return new Set(JSON.parse(localStorage.getItem('catlas_liked_stories') || '[]'));
    } catch {
      return new Set();
    }
  });

  const [compareSlugs, setCompareSlugs] = useState<string[]>([]);
  const [showCompareModal, setShowCompareModal] = useState(false);

  const [careers, setCareers] = useState<CareerSummary[]>([]);
  const [categories, setCategories] = useState<Array<{ category: string; count: number }>>([]);
  const [interests, setInterests] = useState<Array<{ id: string; label: string }>>([]);
  const [stats, setStats] = useState({
    totalCareers: 0,
    nicheCareers: 0,
    remoteFriendly: 0,
    freeResources: 0,
    scholarships: 0,
    stories: 0,
  });
  const [pendingCount, setPendingCount] = useState(0);

  const [detail, setDetail] = useState<CareerDetailResponse | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [contributePrefill, setContributePrefill] = useState('');

  const [manualLocation, setManualLocation] = useState<UserLocation | null>(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('ip')) return null;
      const saved = localStorage.getItem('catlas_user_location');
      return saved ? (JSON.parse(saved) as UserLocation) : null;
    } catch {
      return null;
    }
  });
  const [ipLocation, setIpLocation] = useState<UserLocation>(() =>
    resolveGeoToUserLocation({ countryCode: 'IN', source: 'fallback' })
  );
  const [locationReady, setLocationReady] = useState<boolean>(() => Boolean(manualLocation));

  const userLocation: UserLocation = manualLocation || ipLocation;

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
    localStorage.setItem('catlas_theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  async function refreshAll(): Promise<UserLocation> {
    const params = new URLSearchParams(window.location.search);
    const explicitIp = params.get('ip');
    const metaUrl = apiUrl(explicitIp ? `/api/meta?ip=${encodeURIComponent(explicitIp)}` : '/api/meta');

    const [metaRes, careersRes, healthRes] = await Promise.all([
      fetch(metaUrl).then((r) => r.json() as Promise<any>),
      fetch(apiUrl('/api/careers')).then((r) => r.json() as Promise<{ careers: CareerSummary[] }>),
      fetch(apiUrl('/api/health')).then((r) => r.json() as Promise<{ counts?: { pendingSubmissions?: number } }>),
    ]);
    setCategories(metaRes.categories || []);
    setInterests(metaRes.interests || []);
    setStats(metaRes.stats || stats);
    setCareers(careersRes.careers || []);
    setPendingCount(healthRes.counts?.pendingSubmissions ?? 0);

    let detected: UserLocation = metaRes.detectedLocation || ipLocation;
    if (detected.source === 'fallback') {
      try {
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
        if (tz && tz !== 'Asia/Kolkata' && tz !== 'Asia/Calcutta') {
          detected = resolveGeoToUserLocation({ countryCode: 'GLOBAL', source: 'timezone' });
        }
      } catch {
        // ignore
      }
    }
    setIpLocation(detected);
    setLocationReady(true);
    return manualLocation || detected;
  }

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);

    refreshAll().then((resolvedLoc) => {
      const params = new URLSearchParams(window.location.search);
      const q = params.get('q');
      if (q && q.trim()) {
        setGlobalQuery(q.trim());
        setTab('explore');
      }
      const slug = params.get('career');
      if (slug) {
        openCareer(slug, resolvedLoc.country, resolvedLoc.region);
      }
    });

    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  useEffect(() => {
    const defaultTitle = 'CurioNest — Free Career Guide, Syllabus & Scholarships After 10th & 12th';
    const defaultDesc =
      'Explore 1,000+ career paths after Class 10 & 12 beyond doctor & engineer. Zero-login guide with 4,000+ free NCERT/SWAYAM/NPTEL links & 95 state-to-global scholarships.';
    const metaDesc = document.querySelector('meta[name="description"]');

    if (detail?.career) {
      document.title = `${detail.career.title} — Roadmap, Syllabus & Scholarships | CurioNest`;
      if (metaDesc) metaDesc.setAttribute('content', detail.career.summary.slice(0, 158));
    } else {
      document.title = defaultTitle;
      if (metaDesc) metaDesc.setAttribute('content', defaultDesc);
    }
  }, [detail]);

  function handleGlobalLocationChange(value: string) {
    if (value === '__AUTO__') {
      localStorage.removeItem('catlas_user_location');
      setManualLocation(null);
      return;
    }
    const nextLoc = fromLocationKey(value);
    localStorage.setItem('catlas_user_location', JSON.stringify(nextLoc));
    setManualLocation(nextLoc);
  }

  async function openCareer(slug: string, country: string, region: string) {
    setDetailLoading(true);
    setDetail(null);
    try {
      const res = await fetch(apiUrl(`/api/careers/${encodeURIComponent(slug)}?country=${country}&region=${region}`));
      if (res.ok) {
        const data = (await res.json()) as CareerDetailResponse;
        setDetail(data);
      }
    } finally {
      setDetailLoading(false);
    }
  }

  async function toggleLikeCareer(slug: string) {
    const alreadyLiked = likedCareers.has(slug);
    const delta = alreadyLiked ? -1 : 1;

    const next = new Set(likedCareers);
    if (alreadyLiked) next.delete(slug);
    else next.add(slug);
    setLikedCareers(next);
    localStorage.setItem('catlas_liked_careers', JSON.stringify([...next]));

    setCareers((prev) =>
      prev.map((c) => (c.slug === slug ? { ...c, likes_count: Math.max(0, (c.likes_count || 0) + delta) } : c))
    );
    setDetail((prev) =>
      prev && prev.career.slug === slug
        ? { ...prev, career: { ...prev.career, likes_count: Math.max(0, (prev.career.likes_count || 0) + delta) } }
        : prev
    );

    await fetch(apiUrl(`/api/careers/${encodeURIComponent(slug)}/like`), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ delta }),
    });
  }

  function toggleSaveCareer(slug: string) {
    const next = new Set(savedCareers);
    if (next.has(slug)) next.delete(slug);
    else next.add(slug);
    setSavedCareers(next);
    localStorage.setItem('catlas_saved_careers', JSON.stringify([...next]));
  }

  function toggleCompare(slug: string) {
    setCompareSlugs((prev) => {
      if (prev.includes(slug)) return prev.filter((x) => x !== slug);
      if (prev.length >= 2) return [prev[1], slug];
      return [...prev, slug];
    });
  }

  async function toggleLikeStory(id: number) {
    const alreadyLiked = likedStories.has(id);
    const delta = alreadyLiked ? -1 : 1;

    const next = new Set(likedStories);
    if (alreadyLiked) next.delete(id);
    else next.add(id);
    setLikedStories(next);
    localStorage.setItem('catlas_liked_stories', JSON.stringify([...next]));

    await fetch(apiUrl(`/api/stories/${id}/like`), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ delta }),
    });
  }

  function handleGlobalSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTab('explore');
  }

  function goToContribute(prefill = '') {
    setContributePrefill(prefill);
    setTab('contribute');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function switchTab(nextTab: Tab) {
    setTab(nextTab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const t = UI_TEXT[lang];

  return (
    <div>
      {/* Compact Floating Pill Navbar */}
      <div className="navbar-wrap no-print">
        <header className="navbar">
          <div className="navbar-inner">
            <div className="navbar-top">
              <div className="brand" onClick={() => switchTab('finder')}>
                <img
                  src="./curionest-logo.png"
                  alt="CurioNest Logo"
                  className="brand-img"
                />
                <div>
                  <div className="brand-title">{t.brandName}</div>
                  <div className="brand-sub">{t.brandSub}</div>
                </div>
              </div>

              <div className="nav-controls">
                <div
                  className="location-pill"
                  title={manualLocation ? 'Selected Location' : `Auto-detected from IP (${userLocation.shortLabel})`}
                >
                  <MapPin size={13} color="#0d9488" style={{ flexShrink: 0 }} />
                  <select
                    className="location-select"
                    aria-label="Location"
                    value={manualLocation ? toLocationKey(manualLocation.country, manualLocation.region) : '__AUTO__'}
                    onChange={(e) => handleGlobalLocationChange(e.target.value)}
                  >
                    <option value="__AUTO__">
                      Auto: {ipLocation.shortLabel}
                    </option>
                    <option value="IN-ALL">{t.locIN}</option>
                    <option value="GLOBAL">{t.locGlobal}</option>
                    {INDIA_STATES_AND_UTS.map((r) => (
                      <option key={r.code} value={r.code}>
                        India — {r.name}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  className="btn btn-sm nav-theme-btn"
                  onClick={() => setDarkMode((v) => !v)}
                  aria-label="Toggle Dark Mode"
                >
                  {darkMode ? <Sun size={14} /> : <Moon size={14} />}
                  <span className="desktop-only">{darkMode ? t.lightMode : t.darkMode}</span>
                </button>

                <select
                  className="lang-select"
                  aria-label="Language"
                  value={lang}
                  onChange={(e) => setLang(e.target.value as LanguageCode)}
                >
                  <option value="en">English</option>
                  <option value="bn">বাংলা</option>
                  <option value="hi">हिन्दी</option>
                </select>
              </div>
            </div>

            <nav className="nav-links">
              <button type="button" className={`nav-btn ${tab === 'finder' ? 'active' : ''}`} onClick={() => switchTab('finder')}>
                <Sparkles size={13} /> {t.navFinder}
              </button>
              <button type="button" className={`nav-btn ${tab === 'explore' ? 'active' : ''}`} onClick={() => switchTab('explore')}>
                <Grid size={13} /> {t.navExplore} ({stats.totalCareers})
              </button>
              <button type="button" className={`nav-btn ${tab === 'scholarships' ? 'active' : ''}`} onClick={() => switchTab('scholarships')}>
                <Award size={13} /> {t.navScholarships} ({stats.scholarships})
              </button>
              <button type="button" className={`nav-btn ${tab === 'stories' ? 'active' : ''}`} onClick={() => switchTab('stories')}>
                <BookHeart size={13} /> {t.navStories} ({stats.stories})
              </button>
              <button type="button" className={`nav-btn ${tab === 'contribute' ? 'active' : ''}`} onClick={() => switchTab('contribute')}>
                <PlusCircle size={13} /> {t.navContribute}
              </button>
              <button type="button" className={`nav-btn ${tab === 'teacher' ? 'active' : ''}`} onClick={() => switchTab('teacher')}>
                <GraduationCap size={13} /> {lang === 'bn' ? 'শিক্ষক কিট' : lang === 'hi' ? 'शिक्षक किट' : 'Teachers'}
              </button>
              <button type="button" className={`nav-btn ${tab === 'review' ? 'active' : ''}`} onClick={() => switchTab('review')}>
                <ShieldCheck size={13} /> {t.navReview}
                {pendingCount > 0 && <span className="badge-count">{pendingCount}</span>}
              </button>
            </nav>
          </div>
        </header>
      </div>

      {/* Offline Mode Indicator */}
      {!isOnline && (
        <div className="container no-print" style={{ marginTop: 10 }}>
          <div className="card" style={{ background: 'var(--accent-soft)', borderColor: '#f59e0b', padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.86rem' }}>
            <WifiOff size={16} color="#b45309" />
            <strong>Offline Mode:</strong> Showing cached CurioNest data & your saved shortlist without mobile data.
          </div>
        </div>
      )}

      {/* Always-Visible Global Search Bar */}
      <div className="global-search-bar no-print">
        <form onSubmit={handleGlobalSearchSubmit} className="search-pill-box">
          <i className="fa-solid fa-magnifying-glass fa-beat" style={{ color: '#0d9488' }} />
          <input
            className="search-pill-input"
            placeholder={t.alwaysSearchPh}
            value={globalQuery}
            onChange={(e) => {
              setGlobalQuery(e.target.value);
              if (e.target.value.trim().length > 0 && tab !== 'explore') {
                setTab('explore');
              }
            }}
          />
          {globalQuery && (
            <button type="button" className="btn btn-sm" onClick={() => setGlobalQuery('')}>
              <X size={14} />
            </button>
          )}
          <button type="submit" className="btn btn-saffron btn-sm" style={{ borderRadius: 999, padding: '8px 16px' }}>
            {t.searchBtnLabel}
          </button>
        </form>
      </div>

      {/* Bharsha-Inspired Split Hero (Only on Career Finder home) */}
      {tab === 'finder' && (
        <>
          <section className="hero-section no-print">
            <div className="hero-grid">
              <div>
                <span className="pill pill-warn" style={{ fontSize: '0.78rem' }}>
                  <i className="fa-solid fa-sparkles" /> {t.heroBadge}
                </span>
                <h1 className="hero-title">
                  <span className="hero-highlight">{t.heroTitle}</span>
                </h1>
                <p className="hero-sub">{t.heroDesc}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => document.getElementById('quick-finder')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    <i className="fa-solid fa-route" /> {t.simpleFinderTitle}
                  </button>
                  <button type="button" className="btn btn-saffron" onClick={() => switchTab('explore')}>
                    <i className="fa-solid fa-compass" /> {t.navExplore} ({stats.totalCareers})
                  </button>
                </div>
              </div>

              {/* Right Focal Card with Animated Animals */}
              <div className="hero-right-backdrop">
                <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', marginBottom: 12 }}>
                  <CuriousMonkey size={66} />
                  <SmartSquirrel size={66} />
                  <WiseTortoise size={66} />
                </div>

                <div className="glance-card">
                  <strong style={{ fontSize: '1.05rem', display: 'block' }}>{t.glanceTitle}</strong>
                  <div style={{ fontSize: '0.78rem', opacity: 0.9, marginBottom: 6 }}>{t.glanceSub}</div>
                  <div className="glance-row">
                    <span><i className="fa-solid fa-briefcase" /> {t.statCareers}</span>
                    <strong>{stats.totalCareers} ({stats.nicheCareers} {t.statNiche})</strong>
                  </div>
                  <div className="glance-row">
                    <span><i className="fa-solid fa-book-open" /> {t.statResources}</span>
                    <strong>{stats.freeResources}</strong>
                  </div>
                  <div className="glance-row">
                    <span><i className="fa-solid fa-graduation-cap" /> {t.statScholarships}</span>
                    <strong>{stats.scholarships}</strong>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <HowToGuide lang={lang} darkMode={darkMode} />
        </>
      )}

      <main className="container main-wrap">
        {tab === 'finder' && (
          <DiscoveryWizard
            lang={lang}
            darkMode={darkMode}
            userLocation={userLocation}
            allCareers={careers}
            interestsList={interests}
            likedCareers={likedCareers}
            savedCareers={savedCareers}
            compareSlugs={compareSlugs}
            onToggleLikeCareer={toggleLikeCareer}
            onToggleSaveCareer={toggleSaveCareer}
            onToggleCompare={toggleCompare}
            onOpenCareer={openCareer}
            onGoToStories={() => switchTab('stories')}
            onFilterEarnWhileLearn={() => {
              setEarnOnly(true);
              switchTab('explore');
            }}
          />
        )}

        {tab === 'explore' && (
          <ExploreGrid
            lang={lang}
            darkMode={darkMode}
            userLocation={userLocation}
            careers={careers}
            categories={categories}
            likedCareers={likedCareers}
            savedCareers={savedCareers}
            compareSlugs={compareSlugs}
            globalQuery={globalQuery}
            earnOnly={earnOnly}
            onToggleEarnOnly={() => setEarnOnly((v) => !v)}
            onChangeGlobalQuery={setGlobalQuery}
            onToggleLikeCareer={toggleLikeCareer}
            onToggleSaveCareer={toggleSaveCareer}
            onToggleCompare={toggleCompare}
            onOpenCareer={openCareer}
            onGoToContribute={goToContribute}
          />
        )}

        {tab === 'scholarships' && <ScholarshipsView lang={lang} darkMode={darkMode} userLocation={userLocation} locationReady={locationReady} />}

        {tab === 'stories' && (
          <StoriesView
            lang={lang}
            userLocation={userLocation}
            careers={careers}
            likedStories={likedStories}
            onToggleLikeStory={toggleLikeStory}
            onOpenCareer={openCareer}
            onStoryCreated={refreshAll}
          />
        )}

        {tab === 'contribute' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <ContributeView
              lang={lang}
              userLocation={userLocation}
              prefillTitle={contributePrefill}
              onCreatedSubmission={refreshAll}
              onOpenCareer={openCareer}
            />
            <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => switchTab('teacher')}>
                <GraduationCap size={14} /> {lang === 'bn' ? 'শিক্ষক ও স্কুল কিট (প্রিন্ট)' : lang === 'hi' ? 'शिक्षक व स्कूल किट (प्रिंट)' : 'Teacher & School Classroom Kit'}
              </button>
              <button type="button" className="btn btn-sm" onClick={() => switchTab('review')}>
                <ShieldCheck size={14} /> {t.navReview} ({pendingCount})
              </button>
            </div>
          </div>
        )}

        {tab === 'teacher' && <TeacherToolkitView lang={lang} />}

        {tab === 'review' && <ReviewQueueView lang={lang} onApproved={refreshAll} />}
      </main>

      {/* Mobile Bottom Purpose-Focused Navigation Bar */}
      <nav className="mobile-bottom-nav no-print" aria-label="Mobile Navigation">
        <button type="button" className={`mobile-nav-item ${tab === 'finder' ? 'active' : ''}`} onClick={() => switchTab('finder')}>
          <Sparkles size={18} />
          <span>{t.navFinder}</span>
        </button>
        <button type="button" className={`mobile-nav-item ${tab === 'explore' ? 'active' : ''}`} onClick={() => switchTab('explore')}>
          <Grid size={18} />
          <span>{t.navExplore}</span>
        </button>
        <button type="button" className={`mobile-nav-item ${tab === 'scholarships' ? 'active' : ''}`} onClick={() => switchTab('scholarships')}>
          <Award size={18} />
          <span>{t.navScholarships}</span>
        </button>
        <button type="button" className={`mobile-nav-item ${tab === 'stories' ? 'active' : ''}`} onClick={() => switchTab('stories')}>
          <BookHeart size={18} />
          <span>{t.navStories}</span>
        </button>
        <button
          type="button"
          className={`mobile-nav-item ${tab === 'contribute' || tab === 'review' ? 'active' : ''}`}
          onClick={() => switchTab('contribute')}
        >
          <PlusCircle size={18} />
          <span>{t.tabMore}</span>
        </button>
      </nav>

      {/* Floating Compare Tray */}
      {compareSlugs.length > 0 && (
        <div className="compare-bar no-print">
          <span style={{ fontSize: '0.84rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Scale size={16} color="#4f46e5" /> {t.comparingBadge}: {compareSlugs.length}/2
          </span>
          {compareSlugs.length === 2 && (
            <button type="button" className="btn btn-indigo btn-sm" onClick={() => setShowCompareModal(true)}>
              {t.compareNowBtn}
            </button>
          )}
          <button type="button" className="btn btn-sm" onClick={() => setCompareSlugs([])}>
            <X size={13} /> {t.clearCompareBtn}
          </button>
        </div>
      )}

      {showCompareModal && (
        <CompareModal
          slugs={compareSlugs}
          lang={lang}
          userLocation={userLocation}
          onClose={() => setShowCompareModal(false)}
          onOpenCareer={openCareer}
        />
      )}

      <CareerDetailModal
        detail={detail}
        loading={detailLoading}
        lang={lang}
        likedCareers={likedCareers}
        savedCareers={savedCareers}
        likedStories={likedStories}
        onToggleLikeCareer={toggleLikeCareer}
        onToggleSaveCareer={toggleSaveCareer}
        onToggleLikeStory={toggleLikeStory}
        onClose={() => {
          setDetail(null);
          setDetailLoading(false);
        }}
        onStorySubmitted={refreshAll}
      />
    </div>
  );
}

export default App;
