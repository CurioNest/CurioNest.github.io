import type { LanguageCode } from '../types';
import { UI_TEXT } from '../i18n';
import { CuriousMonkey, SmartSquirrel, WiseTortoise } from './Mascots';

interface Props {
  lang: LanguageCode;
  darkMode: boolean;
}

export function HowToGuide({ lang, darkMode }: Props) {
  const t = UI_TEXT[lang];

  const cards = [
    {
      title: t.howStep1Title,
      desc: t.howStep1Desc,
      bg: darkMode
        ? 'linear-gradient(135deg, #1b2838 0%, #102a2e 100%)'
        : 'linear-gradient(135deg, #fef3c7 0%, #ffedd5 100%)',
      border: '#f59e0b',
      icon: 'fa-solid fa-magnifying-glass fa-bounce',
      iconColor: '#d97706',
      mascot: <CuriousMonkey size={64} />,
    },
    {
      title: t.howStep2Title,
      desc: t.howStep2Desc,
      bg: darkMode
        ? 'linear-gradient(135deg, #182e26 0%, #16263a 100%)'
        : 'linear-gradient(135deg, #d1fae5 0%, #ccfbf1 100%)',
      border: '#0d9488',
      icon: 'fa-solid fa-scale-balanced fa-beat',
      iconColor: '#0f766e',
      mascot: <WiseTortoise size={64} />,
    },
    {
      title: t.howStep3Title,
      desc: t.howStep3Desc,
      bg: darkMode
        ? 'linear-gradient(135deg, #271b3d 0%, #1b2438 100%)'
        : 'linear-gradient(135deg, #ede9fe 0%, #fce7f3 100%)',
      border: '#7c3aed',
      icon: 'fa-solid fa-share-nodes fa-bounce',
      iconColor: '#7c3aed',
      mascot: <SmartSquirrel size={64} />,
    },
  ];

  return (
    <section className="band-alt no-print">
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
          <div>
            <h2 className="section-title" style={{ marginBottom: 2 }}>
              <i className="fa-solid fa-wand-magic-sparkles fa-beat" style={{ color: '#ea580c' }} /> {t.howToTitle}
            </h2>
            <p className="muted" style={{ margin: 0, fontSize: '0.88rem' }}>{t.howToSub}</p>
          </div>
        </div>

        <div className="grid-3">
          {cards.map((c, idx) => (
            <div
              key={idx}
              className="howto-card fade-in-up"
              style={{
                background: c.bg,
                borderColor: c.border,
                animationDelay: `${idx * 80}ms`,
              }}
            >
              <div style={{ flexShrink: 0 }}>{c.mascot}</div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <i className={c.icon} style={{ color: c.iconColor, fontSize: '1.05rem' }} />
                  <strong style={{ fontSize: '0.96rem' }}>{c.title}</strong>
                </div>
                <p className="muted" style={{ margin: 0, fontSize: '0.84rem' }}>{c.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
