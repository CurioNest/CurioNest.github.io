import { useEffect, useState } from 'react';
import { Volume2, Square } from 'lucide-react';
import type { LanguageCode } from '../types';
import { UI_TEXT } from '../i18n';
import { isSpeechSupported, speakText, stopSpeaking } from '../utils/speech';

interface Props {
  text: string;
  lang: LanguageCode;
  compact?: boolean;
}

export function ReadAloudButton({ text, lang, compact = false }: Props) {
  const t = UI_TEXT[lang];
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    return () => {
      if (speaking) stopSpeaking();
    };
  }, [speaking]);

  if (!isSpeechSupported()) return null;

  function handleToggle(e: React.MouseEvent) {
    e.stopPropagation();
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
    } else {
      speakText(
        text,
        lang,
        () => setSpeaking(true),
        () => setSpeaking(false)
      );
    }
  }

  return (
    <button
      type="button"
      className={`btn btn-sm ${speaking ? 'btn-indigo' : ''}`}
      onClick={handleToggle}
      title={speaking ? t.stopListenBtn : t.listenBtn}
      aria-label={speaking ? t.stopListenBtn : t.listenBtn}
    >
      {speaking ? <Square size={14} /> : <Volume2 size={14} />}
      {!compact && <span>{speaking ? t.stopListenBtn : t.listenBtn}</span>}
    </button>
  );
}
