"use client";

import { useMemo, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { KathaEvent } from "@/content/types";
import { EventCard, type EventStatus } from "@/components/EventCard";

export type ExplorerItem = { e: KathaEvent; status: EventStatus; stateName: string; katha?: string; search: string };
type Option = { value: string; label: string };
type When = "upcoming" | "past" | "all";

const copy = {
  hi: {
    filters: "खोजें एवं छाँटें", search: "शहर या स्थान खोजें", state: "राज्य", katha: "कथा", month: "माह", any: "सभी",
    when: { upcoming: "आगामी", past: "पूर्व", all: "सभी" }, clear: "साफ़ करें",
    count: (n: number) => `${n.toLocaleString("hi-IN")} आयोजन`, none: "इन विकल्पों से कोई आयोजन नहीं मिला।",
  },
  en: {
    filters: "Search and filter", search: "Search a city or venue", state: "State", katha: "Katha", month: "Month", any: "All",
    when: { upcoming: "Upcoming", past: "Past", all: "All" }, clear: "Clear",
    count: (n: number) => `${n} event${n === 1 ? "" : "s"}`, none: "No events match these filters.",
  },
} as const;

/**
 * Client-side discovery over a server-rendered list: search, state, katha, timeframe and month.
 * The full list is already in the HTML, so this adds no requests; the state pages keep their own URLs for SEO.
 */
export function EventsExplorer({ items, locale, states, kathas, fixedState }: {
  items: ExplorerItem[]; locale: Locale; states: Option[]; kathas: Option[]; fixedState?: string;
}) {
  const c = copy[locale];
  const [q, setQ] = useState("");
  const [state, setState] = useState(fixedState ?? "");
  const [katha, setKatha] = useState("");
  const [when, setWhen] = useState<When>("upcoming");
  const [month, setMonth] = useState("");
  const [open, setOpen] = useState(false);

  const inWhen = (i: ExplorerItem) => when === "all" || (when === "past" ? i.status === "past" : i.status !== "past");
  const months = useMemo(() => {
    const fmt = new Intl.DateTimeFormat(locale === "hi" ? "hi-IN" : "en-IN", { month: "long", year: "numeric", timeZone: "UTC" });
    const keys = [...new Set(items.filter((i) => when === "all" || (when === "past" ? i.status === "past" : i.status !== "past")).map((i) => i.e.start.slice(0, 7)))].sort();
    return keys.map((k) => ({ value: k, label: fmt.format(new Date(`${k}-01T00:00:00Z`)) }));
  }, [items, when, locale]);

  const needle = q.trim().toLowerCase();
  const list = items.filter((i) =>
    inWhen(i) && (!state || i.e.state === state) && (!katha || i.e.katha === katha) &&
    (!month || i.e.start.slice(0, 7) <= month && i.e.end.slice(0, 7) >= month) && (!needle || i.search.includes(needle)));
  if (when === "past") list.reverse();
  const active = [q, !fixedState && state, katha, month].filter(Boolean).length + (when === "upcoming" ? 0 : 1);

  const select = "h-12 w-full rounded-sm border border-line bg-card px-3 text-ink";
  const label = "kicker mb-1.5 block text-gold-ink";

  return (
    <div>
      <div className="rounded-md border border-line bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-3">
          {/* Timeframe as a segmented control: always visible, it is the main switch. */}
          <div role="radiogroup" aria-label={c.filters} className="inline-flex rounded-sm border border-line p-1">
            {(["upcoming", "past", "all"] as const).map((w) => (
              <button key={w} type="button" role="radio" aria-checked={when === w} onClick={() => { setWhen(w); setMonth(""); }}
                className={`min-h-10 rounded-sm px-4 text-sm font-semibold transition-colors ${when === w ? "bg-accent text-paper" : "text-ink-soft hover:text-accent"}`}>
                {c.when[w]}
              </button>
            ))}
          </div>
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="event-filters"
            className="ml-auto inline-flex min-h-11 items-center gap-2 rounded-sm border border-line px-4 text-sm font-semibold md:hidden">
            {c.filters}{active > 0 && <span className="rounded-full bg-brand px-2 text-xs text-brand-ink">{active}</span>}
          </button>
        </div>

        <div id="event-filters" className={`${open ? "grid" : "hidden"} mt-4 gap-4 md:grid md:grid-cols-[1.4fr_1fr_1fr_1fr_auto] md:items-end`}>
          <label className="block"><span className={label}>{c.search}</span>
            <input type="search" value={q} onChange={(ev) => setQ(ev.target.value)} placeholder={locale === "hi" ? "जैसे औरंगाबाद" : "e.g. Aurangabad"} className={`${select} placeholder:text-ink-soft/60`} />
          </label>
          {!fixedState && (
            <label className="block"><span className={label}>{c.state}</span>
              <select value={state} onChange={(ev) => setState(ev.target.value)} className={select}>
                <option value="">{c.any}</option>
                {states.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
            </label>
          )}
          <label className="block"><span className={label}>{c.katha}</span>
            <select value={katha} onChange={(ev) => setKatha(ev.target.value)} className={select}>
              <option value="">{c.any}</option>
              {kathas.map((k) => <option key={k.value} value={k.value}>{k.label}</option>)}
            </select>
          </label>
          <label className="block"><span className={label}>{c.month}</span>
            <select value={month} onChange={(ev) => setMonth(ev.target.value)} className={select}>
              <option value="">{c.any}</option>
              {months.map((m) => <option key={m.value} value={m.value}>{m.label}</option>)}
            </select>
          </label>
          <button type="button" onClick={() => { setQ(""); setState(fixedState ?? ""); setKatha(""); setMonth(""); setWhen("upcoming"); }}
            className="h-12 rounded-sm px-4 text-sm font-semibold text-brand hover:underline disabled:opacity-40" disabled={!active}>
            {c.clear}
          </button>
        </div>
      </div>

      <p className="mt-6 text-sm font-semibold text-ink-soft" aria-live="polite">{c.count(list.length)}</p>
      {list.length ? (
        <ul className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((i) => <li key={i.e.slug}><EventCard e={i.e} locale={locale} stateName={i.stateName} katha={i.katha} status={i.status} /></li>)}
        </ul>
      ) : (
        <p className="mt-4 rounded-md border border-dashed border-line p-10 text-center text-ink-soft">{c.none}</p>
      )}
    </div>
  );
}
