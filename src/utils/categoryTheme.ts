export interface CategoryStyle {
  gradient: string;
  darkGradient: string;
  accent: string;
  badgeBg: string;
  badgeText: string;
  emoji: string;
  faIcon: string;
}

const DEFAULT_STYLE: CategoryStyle = {
  gradient: 'linear-gradient(145deg, #ccfbf1 0%, #e0f2fe 55%, #ffffff 100%)',
  darkGradient: 'linear-gradient(145deg, #0f2e28 0%, #112a3d 100%)',
  accent: '#0d9488',
  badgeBg: '#0d9488',
  badgeText: '#ffffff',
  emoji: '✨',
  faIcon: 'fa-solid fa-compass',
};

export const CATEGORY_STYLES: Record<string, CategoryStyle> = {
  'Cyber & Tech': {
    gradient: 'linear-gradient(145deg, #dbeafe 0%, #e0e7ff 58%, #f5f3ff 100%)',
    darkGradient: 'linear-gradient(145deg, #1a1f45 0%, #0e2c44 100%)',
    accent: '#4338ca',
    badgeBg: '#4f46e5',
    badgeText: '#ffffff',
    emoji: '🛡️',
    faIcon: 'fa-solid fa-shield-halved',
  },
  'Pure Science & Research': {
    gradient: 'linear-gradient(145deg, #d1fae5 0%, #dcfce7 58%, #ecfdf5 100%)',
    darkGradient: 'linear-gradient(145deg, #0d2e22 0%, #12331b 100%)',
    accent: '#047857',
    badgeBg: '#059669',
    badgeText: '#ffffff',
    emoji: '🔬',
    faIcon: 'fa-solid fa-microscope',
  },
  'Healthcare & Life Sciences': {
    gradient: 'linear-gradient(145deg, #ffe4e6 0%, #fecdd3 52%, #fff1f2 100%)',
    darkGradient: 'linear-gradient(145deg, #3b121c 0%, #381515 100%)',
    accent: '#be123c',
    badgeBg: '#e11d48',
    badgeText: '#ffffff',
    emoji: '🩺',
    faIcon: 'fa-solid fa-heart-pulse',
  },
  'Creative & Design': {
    gradient: 'linear-gradient(145deg, #fae8ff 0%, #ffedd5 58%, #fff7ed 100%)',
    darkGradient: 'linear-gradient(145deg, #381442 0%, #3b2010 100%)',
    accent: '#a21caf',
    badgeBg: '#c026d3',
    badgeText: '#ffffff',
    emoji: '🎨',
    faIcon: 'fa-solid fa-palette',
  },
  'Engineering & Trades': {
    gradient: 'linear-gradient(145deg, #fef3c7 0%, #fde68a 52%, #fffbeb 100%)',
    darkGradient: 'linear-gradient(145deg, #362508 0%, #3b260b 100%)',
    accent: '#b45309',
    badgeBg: '#d97706',
    badgeText: '#ffffff',
    emoji: '⚙️',
    faIcon: 'fa-solid fa-gears',
  },
  'Law, Policy & Society': {
    gradient: 'linear-gradient(145deg, #ede9fe 0%, #ddd6fe 55%, #f5f3ff 100%)',
    darkGradient: 'linear-gradient(145deg, #251b47 0%, #1f173d 100%)',
    accent: '#6d28d9',
    badgeBg: '#7c3aed',
    badgeText: '#ffffff',
    emoji: '⚖️',
    faIcon: 'fa-solid fa-scale-balanced',
  },
  'Business & Finance': {
    gradient: 'linear-gradient(145deg, #cffafe 0%, #ccfbf1 55%, #ecfeff 100%)',
    darkGradient: 'linear-gradient(145deg, #0d2e2b 0%, #0e2e36 100%)',
    accent: '#0e7490',
    badgeBg: '#0891b2',
    badgeText: '#ffffff',
    emoji: '📊',
    faIcon: 'fa-solid fa-chart-line',
  },
  'Aviation & Future Mobility': {
    gradient: 'linear-gradient(145deg, #dbeafe 0%, #bae6fd 55%, #eff6ff 100%)',
    darkGradient: 'linear-gradient(145deg, #10254a 0%, #0c2c47 100%)',
    accent: '#1d4ed8',
    badgeBg: '#2563eb',
    badgeText: '#ffffff',
    emoji: '✈️',
    faIcon: 'fa-solid fa-plane-departure',
  },
};

export function getCategoryStyle(category: string): CategoryStyle {
  return CATEGORY_STYLES[category] || DEFAULT_STYLE;
}
