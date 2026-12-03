import type { CSSProperties } from 'react';

interface MascotProps {
  size?: number;
  style?: CSSProperties;
  className?: string;
}

export function CuriousMonkey({ size = 76, style, className = '' }: MascotProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      className={`mascot-float ${className}`}
      style={style}
      aria-hidden="true"
    >
      {/* Curly Tail */}
      <path
        d="M84 82 Q108 75 104 54 Q100 42 90 48"
        stroke="#78350f"
        strokeWidth="6"
        fill="none"
        strokeLinecap="round"
        className="tail-wag"
      />
      {/* Ears */}
      <circle cx="28" cy="52" r="12" fill="#92400e" />
      <circle cx="28" cy="52" r="7" fill="#fde68a" />
      <circle cx="92" cy="52" r="12" fill="#92400e" />
      <circle cx="92" cy="52" r="7" fill="#fde68a" />
      {/* Body */}
      <ellipse cx="60" cy="86" rx="22" ry="20" fill="#92400e" />
      <ellipse cx="60" cy="88" rx="13" ry="13" fill="#fde68a" />
      {/* Head */}
      <circle cx="60" cy="52" r="28" fill="#92400e" />
      <ellipse cx="60" cy="48" rx="21" ry="15" fill="#fde68a" />
      <ellipse cx="60" cy="63" rx="22" ry="14" fill="#fde68a" />
      {/* Eyes & Smile */}
      <circle cx="49" cy="48" r="4.2" fill="#1e293b" className="eye-blink" />
      <circle cx="71" cy="48" r="4.2" fill="#1e293b" className="eye-blink" />
      <circle cx="50.5" cy="46.5" r="1.4" fill="#fff" />
      <circle cx="72.5" cy="46.5" r="1.4" fill="#fff" />
      <circle cx="42" cy="56" r="3.5" fill="#fb7185" opacity="0.55" />
      <circle cx="78" cy="56" r="3.5" fill="#fb7185" opacity="0.55" />
      <path d="M51 64 Q60 72 69 64" stroke="#78350f" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* Little Waving Hand */}
      <circle cx="28" cy="76" r="7" fill="#92400e" className="wing-left" />
    </svg>
  );
}

export function SmartSquirrel({ size = 76, style, className = '' }: MascotProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      className={`mascot-bounce ${className}`}
      style={style}
      aria-hidden="true"
    >
      {/* Big Fluffy Tail */}
      <path
        d="M72 90 Q112 84 108 42 Q104 16 80 28 Q68 38 74 64 Z"
        fill="#ea580c"
        stroke="#9a3412"
        strokeWidth="2.5"
        className="tail-wag"
      />
      <path d="M84 40 Q98 30 98 52 Q96 72 80 76" fill="#fed7aa" opacity="0.6" />
      {/* Ears */}
      <polygon points="36,36 32,16 48,28" fill="#ea580c" stroke="#9a3412" strokeWidth="2" />
      <polygon points="64,36 68,16 52,28" fill="#ea580c" stroke="#9a3412" strokeWidth="2" />
      {/* Body */}
      <ellipse cx="52" cy="80" rx="22" ry="22" fill="#f97316" stroke="#9a3412" strokeWidth="2.5" />
      <ellipse cx="48" cy="82" rx="13" ry="14" fill="#ffedd5" />
      {/* Head */}
      <circle cx="50" cy="48" r="22" fill="#f97316" stroke="#9a3412" strokeWidth="2.5" />
      <ellipse cx="45" cy="54" rx="14" ry="10" fill="#ffedd5" />
      {/* Eyes & Cheek */}
      <circle cx="41" cy="45" r="3.8" fill="#1e293b" className="eye-blink" />
      <circle cx="57" cy="45" r="3.8" fill="#1e293b" className="eye-blink" />
      <circle cx="42" cy="43.8" r="1.3" fill="#fff" />
      <circle cx="58" cy="43.8" r="1.3" fill="#fff" />
      <circle cx="48" cy="52" r="3" fill="#7c2d12" />
      <path d="M43 57 Q48 61 53 57" stroke="#7c2d12" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      {/* Tiny Acorn */}
      <ellipse cx="32" cy="82" rx="7" ry="8" fill="#b45309" />
      <path d="M24 78 Q32 72 40 78 Z" fill="#78350f" />
    </svg>
  );
}

export function WiseTortoise({ size = 76, style, className = '' }: MascotProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      className={`mascot-float ${className}`}
      style={style}
      aria-hidden="true"
    >
      {/* Feet */}
      <ellipse cx="38" cy="88" rx="9" ry="7" fill="#16a34a" stroke="#14532d" strokeWidth="2.5" />
      <ellipse cx="76" cy="88" rx="9" ry="7" fill="#16a34a" stroke="#14532d" strokeWidth="2.5" />
      {/* Tail */}
      <polygon points="22,76 12,78 22,82" fill="#16a34a" />
      {/* Colorful Shell */}
      <path d="M22 78 C22 40 90 40 90 78 Z" fill="#0d9488" stroke="#134e4a" strokeWidth="3" />
      <polygon points="44,54 56,48 68,54 64,68 48,68" fill="#fbbf24" stroke="#134e4a" strokeWidth="2" />
      <polygon points="28,68 40,58 46,72 30,76" fill="#2dd4bf" stroke="#134e4a" strokeWidth="2" />
      <polygon points="84,68 72,58 66,72 82,76" fill="#2dd4bf" stroke="#134e4a" strokeWidth="2" />
      {/* Shell Rim */}
      <rect x="19" y="74" width="74" height="9" rx="4.5" fill="#f59e0b" stroke="#78350f" strokeWidth="2" />
      {/* Head */}
      <circle cx="96" cy="64" r="14" fill="#22c55e" stroke="#14532d" strokeWidth="2.5" />
      <circle cx="101" cy="60" r="3.2" fill="#1e293b" className="eye-blink" />
      <circle cx="102" cy="59" r="1.1" fill="#fff" />
      <path d="M95 69 Q101 73 106 69" stroke="#14532d" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      {/* Little Glasses for Wise Tortoise */}
      <circle cx="101" cy="60" r="6" fill="none" stroke="#1e293b" strokeWidth="1.8" />
    </svg>
  );
}

export function ExplorerBee({ size = 76, style, className = '' }: MascotProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      className={`mascot-float ${className}`}
      style={style}
      aria-hidden="true"
    >
      <ellipse cx="40" cy="38" rx="18" ry="11" transform="rotate(-25 40 38)" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="2.5" className="wing-left" />
      <ellipse cx="80" cy="38" rx="18" ry="11" transform="rotate(25 80 38)" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="2.5" className="wing-right" />
      <ellipse cx="60" cy="68" rx="28" ry="24" fill="#fbbf24" stroke="#78350f" strokeWidth="3" />
      <path d="M36 62 Q60 55 84 62" stroke="#451a03" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M38 76 Q60 69 82 76" stroke="#451a03" strokeWidth="6" fill="none" strokeLinecap="round" />
      <polygon points="56,92 64,92 60,101" fill="#451a03" />
      <path d="M40 44 Q60 28 80 44 Z" fill="#0d9488" stroke="#134e4a" strokeWidth="2.5" />
      <ellipse cx="60" cy="45" rx="24" ry="4" fill="#14b8a6" stroke="#134e4a" strokeWidth="2" />
      <circle cx="50" cy="56" r="4" fill="#1e293b" className="eye-blink" />
      <circle cx="70" cy="56" r="4" fill="#1e293b" className="eye-blink" />
      <circle cx="51.2" cy="54.8" r="1.3" fill="#ffffff" />
      <circle cx="71.2" cy="54.8" r="1.3" fill="#ffffff" />
      <circle cx="43" cy="62" r="3.5" fill="#fb7185" opacity="0.65" />
      <circle cx="77" cy="62" r="3.5" fill="#fb7185" opacity="0.65" />
      <path d="M53 63 Q60 69 67 63" stroke="#451a03" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function CuriousLadybug({ size = 64, style, className = '' }: MascotProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 110 110"
      className={`mascot-bounce ${className}`}
      style={style}
      aria-hidden="true"
    >
      <path d="M44 28 Q36 16 30 18" stroke="#1e293b" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="29" cy="18" r="3.5" fill="#f43f5e" />
      <path d="M66 28 Q74 16 80 18" stroke="#1e293b" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="81" cy="18" r="3.5" fill="#f43f5e" />
      <path d="M25 55 L15 50 M24 70 L13 72 M85 55 L95 50 M86 70 L97 72" stroke="#1e293b" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="55" cy="64" r="30" fill="#f43f5e" stroke="#881337" strokeWidth="3" />
      <line x1="55" y1="44" x2="55" y2="94" stroke="#881337" strokeWidth="2.5" />
      <circle cx="40" cy="58" r="5" fill="#1e293b" />
      <circle cx="70" cy="58" r="5" fill="#1e293b" />
      <circle cx="42" cy="76" r="4" fill="#1e293b" />
      <circle cx="68" cy="76" r="4" fill="#1e293b" />
      <path d="M35 44 Q55 24 75 44 Z" fill="#1e293b" />
      <circle cx="47" cy="38" r="3.5" fill="#ffffff" />
      <circle cx="63" cy="38" r="3.5" fill="#ffffff" />
      <circle cx="47" cy="38" r="1.8" fill="#0f172a" className="eye-blink" />
      <circle cx="63" cy="38" r="1.8" fill="#0f172a" className="eye-blink" />
    </svg>
  );
}

export function WiseOwl({ size = 68, style, className = '' }: MascotProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 110 110"
      className={`mascot-float ${className}`}
      style={style}
      aria-hidden="true"
    >
      <polygon points="55,10 86,21 55,32 24,21" fill="#312e81" stroke="#1e1b4b" strokeWidth="2" />
      <line x1="82" y1="22" x2="82" y2="35" stroke="#fbbf24" strokeWidth="2.5" />
      <circle cx="82" cy="36" r="3" fill="#fbbf24" />
      <ellipse cx="55" cy="64" rx="28" ry="30" fill="#8b5cf6" stroke="#4c1d95" strokeWidth="3" />
      <ellipse cx="55" cy="72" rx="18" ry="18" fill="#ede9fe" />
      <ellipse cx="26" cy="66" rx="8" ry="16" transform="rotate(14 26 66)" fill="#7c3aed" stroke="#4c1d95" strokeWidth="2.5" />
      <ellipse cx="84" cy="66" rx="8" ry="16" transform="rotate(-14 84 66)" fill="#7c3aed" stroke="#4c1d95" strokeWidth="2.5" />
      <circle cx="43" cy="51" r="10" fill="#ffffff" stroke="#4c1d95" strokeWidth="2.5" />
      <circle cx="67" cy="51" r="10" fill="#ffffff" stroke="#4c1d95" strokeWidth="2.5" />
      <circle cx="44" cy="51" r="4.5" fill="#1e293b" className="eye-blink" />
      <circle cx="66" cy="51" r="4.5" fill="#1e293b" className="eye-blink" />
      <polygon points="51,57 59,57 55,64" fill="#f59e0b" stroke="#b45309" strokeWidth="1.5" />
      <path d="M43 93 L40 99 M46 93 L46 99 M64 93 L64 99 M67 93 L70 99" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function ScholarFox({ size = 66, style, className = '' }: MascotProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 110 110"
      className={`mascot-bounce ${className}`}
      style={style}
      aria-hidden="true"
    >
      <path d="M76 80 Q100 65 95 45 Q84 48 76 66 Z" fill="#ea580c" stroke="#9a3412" strokeWidth="2.5" className="tail-wag" />
      <path d="M90 55 Q95 45 95 45 Q88 47 85 52 Z" fill="#fff7ed" />
      <polygon points="30,44 26,18 46,32" fill="#f97316" stroke="#9a3412" strokeWidth="2.5" />
      <polygon points="80,44 84,18 64,32" fill="#f97316" stroke="#9a3412" strokeWidth="2.5" />
      <ellipse cx="55" cy="77" rx="22" ry="18" fill="#ea580c" stroke="#9a3412" strokeWidth="2.5" />
      <ellipse cx="55" cy="50" rx="26" ry="21" fill="#f97316" stroke="#9a3412" strokeWidth="2.5" />
      <path d="M31 53 Q55 72 79 53 Q66 68 55 70 Q44 68 31 53 Z" fill="#fff7ed" />
      <circle cx="45" cy="47" r="3.5" fill="#1e293b" className="eye-blink" />
      <circle cx="65" cy="47" r="3.5" fill="#1e293b" className="eye-blink" />
      <circle cx="55" cy="60" r="4" fill="#1e293b" />
    </svg>
  );
}

export function StoryButterfly({ size = 64, style, className = '' }: MascotProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 110 110"
      className={`mascot-float ${className}`}
      style={style}
      aria-hidden="true"
    >
      <ellipse cx="33" cy="44" rx="21" ry="17" transform="rotate(-20 33 44)" fill="#ec4899" stroke="#9d174d" strokeWidth="2.5" className="wing-left" />
      <ellipse cx="77" cy="44" rx="21" ry="17" transform="rotate(20 77 44)" fill="#ec4899" stroke="#9d174d" strokeWidth="2.5" className="wing-right" />
      <ellipse cx="36" cy="70" rx="16" ry="13" transform="rotate(15 36 70)" fill="#f472b6" stroke="#9d174d" strokeWidth="2.5" className="wing-left" />
      <ellipse cx="74" cy="70" rx="16" ry="13" transform="rotate(-15 74 70)" fill="#f472b6" stroke="#9d174d" strokeWidth="2.5" className="wing-right" />
      <circle cx="31" cy="43" r="5" fill="#fef08a" />
      <circle cx="79" cy="43" r="5" fill="#fef08a" />
      <rect x="50" y="34" width="10" height="48" rx="5" fill="#312e81" />
      <circle cx="55" cy="30" r="8" fill="#312e81" />
      <path d="M51 24 Q44 12 38 14 M59 24 Q66 12 72 14" stroke="#312e81" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <circle cx="52" cy="29" r="1.8" fill="#fff" />
      <circle cx="58" cy="29" r="1.8" fill="#fff" />
    </svg>
  );
}

export function CurioNestLogo({ size = 40, style, className = '' }: MascotProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 128 128"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="cnBrandBg" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#0f766e" />
          <stop offset="55%" stopColor="#0d9488" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
      <rect width="128" height="128" rx="30" fill="url(#cnBrandBg)" />
      <path d="M64 60 Q48 44 36 28" fill="none" stroke="#fde047" strokeWidth="4" strokeLinecap="round" strokeDasharray="6 5" opacity="0.9" />
      <path d="M64 60 Q82 40 94 26" fill="none" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M94 14 L97 23 L106 26 L97 29 L94 38 L91 29 L82 26 L91 23 Z" fill="#fde047" />
      <circle cx="34" cy="24" r="4.5" fill="#fef08a" />
      <ellipse cx="62" cy="64" rx="19" ry="18" fill="#38bdf8" />
      <ellipse cx="64" cy="69" rx="12" ry="11" fill="#e0f2fe" />
      <path d="M44 64 Q40 52 52 54" fill="#0284c7" />
      <path d="M56 44 Q58 34 65 38 Q68 32 70 43" fill="#0284c7" />
      <circle cx="69" cy="57" r="3.4" fill="#0f172a" />
      <circle cx="70.2" cy="55.8" r="1.2" fill="#ffffff" />
      <polygon points="78,56 91,51 79,63" fill="#fbbf24" stroke="#d97706" strokeWidth="1" strokeLinejoin="round" />
      <path d="M22 72 Q64 82 106 72 C104 98 86 110 64 110 C42 110 24 98 22 72 Z" fill="#92400e" />
      <ellipse cx="64" cy="73" rx="42" ry="9" fill="#b45309" />
      <ellipse cx="64" cy="73" rx="34" ry="5.5" fill="#451a03" opacity="0.65" />
      <path d="M27 80 Q64 93 101 80" fill="none" stroke="#fde68a" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
      <path d="M32 90 Q64 102 96 90" fill="none" stroke="#fcd34d" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
      <path d="M24 74 Q14 64 26 60 Q32 68 24 74 Z" fill="#4ade80" />
    </svg>
  );
}
