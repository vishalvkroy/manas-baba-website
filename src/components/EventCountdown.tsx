"use client";

import { useSyncExternalStore } from "react";

// Ticks every 30 s; the snapshot is rounded to the minute so it stays stable between ticks.
const subscribe = (cb: () => void) => { const id = setInterval(cb, 30_000); return () => clearInterval(id); };
const minuteNow = () => Math.floor(Date.now() / 6e4) * 6e4;

type Labels = { startsIn: string; live: string; ended: string; units: { d: string; h: string; m: string } };

/**
 * Days/hours/minutes to the first session, then "happening now", then "concluded".
 * Client-only because the page is prerendered; until mounted it holds its height so nothing shifts.
 */
export function EventCountdown({ start, end, labels }: { start: string; end: string; labels: Labels }) {
  const now = useSyncExternalStore(subscribe, minuteNow, () => null);

  if (now === null) return <div className="h-[5.5rem]" aria-hidden />;

  const from = Date.parse(start), to = Date.parse(end);
  if (now >= to) return <p className="flex h-[5.5rem] items-center text-lg text-paper/80">{labels.ended}</p>;
  if (now >= from) {
    return (
      <p className="flex h-[5.5rem] items-center gap-3 text-xl font-semibold text-gold">
        <span className="relative flex h-3 w-3" aria-hidden>
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75" />
          <span className="relative inline-flex h-3 w-3 rounded-full bg-red-500" />
        </span>
        {labels.live}
      </p>
    );
  }

  const mins = Math.floor((from - now) / 6e4);
  const parts = [[Math.floor(mins / 1440), labels.units.d], [Math.floor(mins / 60) % 24, labels.units.h], [mins % 60, labels.units.m]] as const;
  return (
    <div className="h-[5.5rem]">
      <p className="text-sm font-semibold text-paper/70">{labels.startsIn}</p>
      <dl className="mt-2 flex gap-2">
        {parts.map(([n, unit]) => (
          <div key={unit} className="min-w-16 rounded-xl border border-gold/40 bg-white/5 px-3 py-1.5 text-center">
            <dt className="sr-only">{unit}</dt>
            <dd className="text-2xl font-semibold tabular-nums leading-tight">{String(n).padStart(2, "0")}</dd>
            <dd className="text-xs text-paper/70" aria-hidden>{unit}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
