// Decorative SVGs used across the site.

export function DiyaLogo({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="diya-logo">
      <defs>
        <linearGradient id="dl-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe9a8" />
          <stop offset="1" stopColor="#c8902e" />
        </linearGradient>
        <radialGradient id="dl-flame" cx="0.5" cy="0.7" r="0.6">
          <stop offset="0" stopColor="#fff6d0" />
          <stop offset="0.5" stopColor="#ffb347" />
          <stop offset="1" stopColor="#e8552a" />
        </radialGradient>
      </defs>
      <path className="diya-flame" d="M32 6c-4 7-9 11-9 18a9 9 0 0 0 18 0c0-7-5-11-9-18z" fill="url(#dl-flame)" />
      <path d="M8 38h48c-2 10-11 17-24 17S10 48 8 38z" fill="url(#dl-gold)" />
      <ellipse cx="32" cy="38" rx="24" ry="4" fill="#f6d77a" />
    </svg>
  );
}

export function Mandala({ className = '' }) {
  const petals = Array.from({ length: 24 });
  const inner = Array.from({ length: 12 });
  return (
    <svg viewBox="-100 -100 200 200" className={className} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="0.5">
        <circle r="96" />
        <circle r="88" strokeDasharray="1 3" />
        {petals.map((_, i) => (
          <path key={i} transform={`rotate(${i * 15})`} d="M0 -86 C 10 -70, 10 -55, 0 -44 C -10 -55, -10 -70, 0 -86 Z" />
        ))}
        <circle r="44" />
        {inner.map((_, i) => (
          <path key={i} transform={`rotate(${i * 30 + 15})`} d="M0 -42 C 14 -30, 14 -18, 0 -10 C -14 -18, -14 -30, 0 -42 Z" />
        ))}
        <circle r="10" />
        <circle r="66" strokeDasharray="2 2" />
      </g>
    </svg>
  );
}

export function Divider({ light = false }) {
  return (
    <div className={`divider ${light ? 'divider--light' : ''}`} aria-hidden="true">
      <span className="divider__line" />
      <svg viewBox="0 0 40 24" width="40" height="24">
        <path d="M20 2c-3 5-7 8-7 13a7 7 0 0 0 14 0c0-5-4-8-7-13z" fill="currentColor" />
      </svg>
      <span className="divider__line" />
    </div>
  );
}

// Temple silhouette used at the top of the footer.
export function TempleSkyline() {
  return (
    <svg className="skyline" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
      <path
        fill="currentColor"
        d="M0 120V96H200V86H215V78H285V86H300V96H560V88H600V80H640V70H662L700 32L714 14L720 2L726 14L740 32L778 70H800V80H840V88H880V96H1140V86H1155V78H1225V86H1240V96H1440V120Z"
      />
    </svg>
  );
}
