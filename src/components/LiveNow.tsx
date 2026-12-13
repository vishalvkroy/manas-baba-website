"use client";

import { useEffect, useState, type ReactNode } from "react";

type Window = { url: string; title: string; from: number; until: number };

/**
 * Shows the red "Live now" bar while the clock is inside one of the windows, otherwise its
 * children (the announcement strip). Checked in the browser every minute, so a prebuilt page
 * still turns live on time without asking the server.
 */
export function LiveNow({ windows, label, watch, children }: { windows: Window[]; label: string; watch: string; children?: ReactNode }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    if (!windows.length) return;
    const tick = () => setNow(Date.now());
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, [windows.length]);
  const w = now === null ? undefined : windows.find((x) => now >= x.from && now < x.until);
  if (!w) return <>{children}</>;
  return (
    <aside aria-label={label} className="bg-red-700 text-white">
      <a href={w.url} rel="noopener" className="group mx-auto flex max-w-6xl items-center justify-center gap-2.5 px-4 py-2 text-sm font-semibold sm:text-base">
        <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden>
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75 motion-reduce:animate-none" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-white" />
        </span>
        <span className="shrink-0 uppercase tracking-wide">{label}</span>
        <span className="truncate font-normal">{w.title}</span>
        <span className="shrink-0 rounded-full bg-white px-3 py-0.5 text-red-700 group-hover:bg-red-50">{watch} →</span>
      </a>
    </aside>
  );
}
