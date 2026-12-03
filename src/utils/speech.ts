import type { LanguageCode } from '../types';

const LANG_LOCALE: Record<LanguageCode, string[]> = {
  en: ['en-in', 'en-gb', 'en-us', 'en'],
  bn: ['bn-in', 'bn-bd', 'bn'],
  hi: ['hi-in', 'hi'],
};

// Known female voices across Windows/Edge Natural, Chrome/Google, Android, and Apple platforms
const FEMALE_VOICE_HINTS = [
  'neerja',
  'heera',
  'swara',
  'kalpana',
  'tanishaa',
  'nabanita',
  'lekha',
  'veena',
  'kiara',
  'priya',
  'ananya',
  'zira',
  'aria',
  'jenny',
  'sonia',
  'libby',
  'samantha',
  'victoria',
  'karen',
  'serena',
  'susan',
  'hazel',
  'moira',
  'tessa',
  'fiona',
  'female',
  'woman',
  'girl',
  'google हिन्दी',
  'google বাংলা',
  'google uk english female',
  'google us english',
];

const MALE_VOICE_HINTS = [
  'ravi',
  'prabhat',
  'madhur',
  'hemant',
  'bashkar',
  'pradeep',
  'david',
  'mark',
  'george',
  'daniel',
  'alex',
  'ryan',
  'guy',
  'christopher',
  'eric',
  'male',
  'man',
];

let cachedVoices: SpeechSynthesisVoice[] = [];

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  const refreshVoices = () => {
    const list = window.speechSynthesis.getVoices();
    if (list.length > 0) cachedVoices = list;
  };
  refreshVoices();
  window.speechSynthesis.addEventListener?.('voiceschanged', refreshVoices);
}

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function stopSpeaking(): void {
  if (!isSpeechSupported()) return;
  window.speechSynthesis.cancel();
}

function pickFriendlyFemaleVoice(lang: LanguageCode): SpeechSynthesisVoice | undefined {
  const live = window.speechSynthesis.getVoices();
  const voices = live.length > 0 ? live : cachedVoices;
  if (voices.length === 0) return undefined;

  const preferredLocales = LANG_LOCALE[lang];
  let bestVoice: SpeechSynthesisVoice | undefined;
  let bestScore = -999;

  for (const voice of voices) {
    const vLang = voice.lang.toLowerCase();
    const vName = voice.name.toLowerCase();

    // Must match at least the base language code (en / bn / hi)
    const localeIdx = preferredLocales.findIndex((loc) => vLang.startsWith(loc));
    if (localeIdx === -1) continue;

    let score = (preferredLocales.length - localeIdx) * 20;

    // Strongly prefer warm, natural-sounding female voices
    if (FEMALE_VOICE_HINTS.some((hint) => vName.includes(hint))) {
      score += 60;
    }
    if (MALE_VOICE_HINTS.some((hint) => vName.includes(hint))) {
      score -= 80;
    }

    // Prefer modern neural/online/google voices over legacy robotic voices
    if (vName.includes('natural') || vName.includes('neural') || vName.includes('online')) {
      score += 25;
    } else if (vName.includes('google')) {
      score += 18;
    }

    if (score > bestScore) {
      bestScore = score;
      bestVoice = voice;
    }
  }

  return bestVoice;
}

export function speakText(
  text: string,
  lang: LanguageCode,
  onStart?: () => void,
  onEnd?: () => void
): boolean {
  if (!isSpeechSupported() || !text.trim()) return false;

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  const preferredLocales = LANG_LOCALE[lang];
  const chosenVoice = pickFriendlyFemaleVoice(lang);

  if (chosenVoice) {
    utterance.voice = chosenVoice;
    utterance.lang = chosenVoice.lang;
  } else {
    utterance.lang = preferredLocales[0];
  }

  // Calm, polite, warm & friendly cadence for students and parents
  utterance.rate = 0.92;
  utterance.pitch = 1.08;
  utterance.volume = 1.0;

  utterance.onstart = () => onStart?.();
  utterance.onend = () => onEnd?.();
  utterance.onerror = () => onEnd?.();

  window.speechSynthesis.speak(utterance);
  return true;
}
