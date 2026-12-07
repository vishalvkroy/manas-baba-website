"use client";

import { useEffect, useRef, useState } from "react";

type Chip = { value: string; label: string };

/**
 * Search and category filters for the media library. The items themselves are rendered on the
 * server (so search engines and no-JS visitors see everything); this only shows or hides them by
 * their data-cat / data-q attributes, which keeps the client bundle to a few hundred bytes.
 */
export function MediaFilter({ chips, labels, children }: {
  chips: Chip[];
  labels: { search: string; all: string; none: string; results: string };
  children: React.ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    el.querySelectorAll<HTMLElement>("[data-q]").forEach((item) => {
      const c = item.dataset.cat ?? "";
      const ok = (!cat || c === cat || c.startsWith(`${cat}:`)) && words.every((w) => item.dataset.q!.includes(w));
      item.hidden = !ok;
      if (ok) shown++;
    });
    el.querySelectorAll<HTMLElement>("[data-block]").forEach((b) => { b.hidden = !b.querySelector("[data-q]:not([hidden])"); });
    setCount(q || cat ? shown : null);
  }, [q, cat]);

  const chip = (value: string, label: string) => (
    <button key={value} type="button" aria-pressed={cat === value} onClick={() => setCat(value)}
      className="rounded-full border border-gold/50 px-4 py-1.5 text-sm font-semibold transition-colors aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-paper hover:border-accent">
      {label}
    </button>
  );

  return (
    <div ref={root}>
      <div className="mb-10 grid gap-4 border-b border-gold/40 pb-6">
        <label className="relative block">
          <span className="sr-only">{labels.search}</span>
          <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-soft" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={labels.search}
            className="min-h-12 w-full rounded-full border-[1.5px] border-line bg-card pl-12 pr-4 text-base focus:border-gold" />
        </label>
        <div className="flex flex-wrap gap-2" role="group" aria-label={labels.search}>
          {chip("", labels.all)}
          {chips.map((c) => chip(c.value, c.label))}
        </div>
        <p aria-live="polite" className="text-sm text-ink-soft">{count !== null && (count ? labels.results.replace("{n}", String(count)) : labels.none)}</p>
      </div>
      {children}
    </div>
  );
}
