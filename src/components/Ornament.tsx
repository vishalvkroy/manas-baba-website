/** Lotus line-art used as a divider and placeholder. Inline SVG: no request, ~0.6KB. */
export function Lotus({ className = "", title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 64 40" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {title && <title>{title}</title>}
      <path d="M32 6c5 6 6 14 0 24C26 20 27 12 32 6Z" />
      <path d="M32 30c-4-7-11-12-20-12 1 8 9 13 20 12Zm0 0c4-7 11-12 20-12-1 8-9 13-20 12Z" />
      <path d="M32 30C24 26 14 26 4 30c9 5 20 5 28 0Zm0 0c8-4 18-4 28 0-9 5-20 5-28 0Z" />
    </svg>
  );
}

/** Manuscript rule: two hairlines meeting at a small diamond. */
export function Divider({ className = "justify-center" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 text-gold ${className}`} aria-hidden>
      <span className="reveal-line h-px w-14 origin-right bg-current opacity-60" />
      <span className="h-2 w-2 rotate-45 border border-current" />
      <span className="reveal-line h-px w-14 origin-left bg-current opacity-60" />
    </div>
  );
}

/** Gold folio frame corners; place inside an element with the .folio class. */
export function FolioCorners() {
  return <><span className="corner tl" aria-hidden /><span className="corner tr" aria-hidden /><span className="corner bl" aria-hidden /><span className="corner br" aria-hidden /></>;
}

/** Ogee arch of a temple jharokha. One path drives the frame, the inner rule and the photo mask. */
export const ARCH = "M0 380V150C0 72 88 44 150 0C212 44 300 72 300 150V380Z";
export const ARCH_MASK = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 380' preserveAspectRatio='none'><path d='${ARCH}'/></svg>`)}")`;

/** 24-petal mandala, drawn once on the server. */
export function Mandala({ className }: { className: string }) {
  const petals = Array.from({ length: 24 }, (_, i) => i * 15);
  return (
    <svg viewBox="-100 -100 200 200" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth=".5">
      <circle r="98" /><circle r="92" strokeDasharray="1 3" /><circle r="62" /><circle r="40" strokeDasharray="2 2" />
      {petals.map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d="M0-62C8-72 8-84 0-92C-8-84-8-72 0-62Z" />
          <path d="M0-40C5-46 5-54 0-60C-5-54-5-46 0-40Z" />
        </g>
      ))}
    </svg>
  );
}

/** Small label above section titles: — TEXT */
export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`kicker flex items-center justify-center gap-3 text-gold-ink ${className}`}>
      <span className="h-px w-6 bg-current opacity-60" aria-hidden />
      {children}
    </p>
  );
}

/* Toran: a marigold-and-mango-leaf garland, the festive doorway hanging. One 96px tile, repeated by an SVG pattern. */
const bead = (t: number) => [96 * t, 6 * (1 - t) ** 2 + 2 * (1 - t) * t * 34 + 6 * t * t] as const;
const BEADS = [0.06, 0.18, 0.3, 0.42, 0.58, 0.7, 0.82, 0.94].map(bead);
const Marigold = ({ x, y, r = 4.6 }: { x: number; y: number; r?: number }) => (
  <g><circle cx={x} cy={y} r={r} fill="#e1861d" /><circle cx={x} cy={y} r={r * .62} fill="#f3b23c" /><circle cx={x} cy={y} r={r} fill="none" stroke="#b25e12" strokeWidth=".6" strokeDasharray="1.2 1.4" /></g>
);
const Leaf = ({ x }: { x: number }) => <path d={`M${x} 5c6 7 6 18 0 27c-6-9-6-20 0-27Z`} fill="#3f6b3c" stroke="#2c4d2a" strokeWidth=".6" />;

export function Toran({ className = "", id = "toran" }: { className?: string; id?: string }) {
  return (
    <svg className={className} aria-hidden height="64" width="100%" preserveAspectRatio="xMidYMin slice">
      <defs>
        <pattern id={id} width="96" height="64" patternUnits="userSpaceOnUse" x="50%">
          <Leaf x={24} /><Leaf x={72} />
          <path d="M0 6Q48 34 96 6" fill="none" stroke="#b89554" strokeWidth=".8" />
          {BEADS.map(([x, y]) => <Marigold key={x} x={x} y={y} />)}
          <path d="M48 21V52" stroke="#b89554" strokeWidth=".8" />
          <Marigold x={48} y={30} r={4} /><Marigold x={48} y={39} r={3.6} /><Marigold x={48} y={47} r={3.2} />
          <path d="M48 51c3 3 3 7 0 10c-3-3-3-7 0-10Z" fill="#c0392b" />
        </pattern>
      </defs>
      <path d="M0 2.5H100000" stroke="#b89554" strokeWidth="2" />
      <rect width="100%" height="64" fill={`url(#${id})`} className="toran-sway" />
    </svg>
  );
}

/** A clay diya with a flickering flame. */
export function Diya({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 60" className={className} aria-hidden>
      <defs><radialGradient id="diya-glow"><stop offset="0" stopColor="#ffcf6b" stopOpacity=".75" /><stop offset="1" stopColor="#ffcf6b" stopOpacity="0" /></radialGradient></defs>
      <circle cx="30" cy="24" r="22" fill="url(#diya-glow)" className="diya-glow" />
      <g className="diya-flame"><path d="M30 10c5 7 6 13 0 19c-6-6-5-12 0-19Z" fill="#ffb02e" /><path d="M30 17c2.5 4 3 7 0 10c-3-3-2.5-6 0-10Z" fill="#fff1c2" /></g>
      <path d="M8 31h44c-2 12-11 18-22 18S10 43 8 31Z" fill="#a5561c" /><path d="M8 31h44" stroke="#d9b978" strokeWidth="1.5" /><path d="M14 38c10 4 22 4 32 0" stroke="#d9b978" strokeWidth=".8" fill="none" />
    </svg>
  );
}
