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
