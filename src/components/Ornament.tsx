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

export function Divider() {
  return (
    <div className="flex items-center justify-center gap-3 text-gold" aria-hidden>
      <span className="reveal-line h-px w-16 origin-right bg-current opacity-50" />
      <Lotus className="h-6 w-10" />
      <span className="reveal-line h-px w-16 origin-left bg-current opacity-50" />
    </div>
  );
}
