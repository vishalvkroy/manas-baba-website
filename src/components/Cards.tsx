import Link from "next/link";
import { localePath, t, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import type { Katha, KathaEvent, Seva } from "@/content/types";
import { dateRange, dayMonth } from "@/lib/format";
import { Lotus } from "./Ornament";

const deva = (n: number, locale: Locale) => n.toLocaleString(locale === "hi" ? "hi-IN-u-nu-deva" : "en-IN");

/** Schedule-board row: big date, title and place, gold hairline on hover. */
export function EventRow({ e, locale, stateName, katha }: { e: KathaEvent; locale: Locale; stateName: string; katha?: string }) {
  const { day, month } = dayMonth(e.start, locale);
  return (
    <li className="reveal border-b border-line last:border-b-0">
      <Link href={localePath(locale, `/events/${e.slug}`)} className="group grid grid-cols-[4.5rem_1fr_auto] items-center gap-4 py-5 sm:grid-cols-[6rem_1fr_14rem_auto] sm:gap-8">
        <span className="text-center leading-none">
          <span className="block font-display text-5xl text-brand sm:text-6xl">{day}</span>
          <span className="mt-1 block text-sm font-semibold text-ink-soft">{month}</span>
        </span>
        <span className="min-w-0">
          <span className="flex flex-wrap items-center gap-2 text-sm font-semibold">
            {e.featured && <span className="rounded-full bg-brand px-2.5 py-0.5 text-xs text-brand-ink">{getDictionary(locale).events.featured}</span>}
            {katha && <span className="text-gold">{katha}</span>}
          </span>
          <span className="row-link font-display text-xl leading-snug sm:text-2xl">{t(e.title, locale)}</span>
          <span className="mt-1 block text-ink-soft sm:hidden">{dateRange(e.start, e.end, locale)}</span>
        </span>
        <span className="hidden text-ink-soft sm:block">
          <span className="block">{dateRange(e.start, e.end, locale)}</span>
          <span className="block">{t(e.city, locale)}, {stateName}</span>
        </span>
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-brand transition-all group-hover:translate-x-1 group-hover:border-brand group-hover:bg-brand group-hover:text-brand-ink" aria-hidden>→</span>
      </Link>
    </li>
  );
}

/** Arch-topped card, like a shrine niche. */
export function KathaCard({ k, locale, index }: { k: Katha; locale: Locale; index?: number }) {
  const dict = getDictionary(locale);
  return (
    <article className="reveal group relative flex flex-col items-center border border-gold/40 bg-card px-6 pb-7 pt-12 text-center shadow-sm transition-[transform,box-shadow] duration-300 arch-card hover:-translate-y-1.5 hover:shadow-xl">
      <span className="pointer-events-none absolute inset-2 border border-gold/25 arch-card" aria-hidden />
      {index !== undefined && <span className="font-display text-sm text-gold">{deva(index + 1, locale)}</span>}
      <Lotus className="mt-2 h-8 w-12 text-gold transition-transform duration-500 group-hover:scale-110" />
      <h3 className="mt-3 font-display text-2xl text-accent">{t(k.name, locale)}</h3>
      <p className="mt-2 flex-1 text-ink-soft">{t(k.summary, locale)}</p>
      <p className="mt-4 rounded-full bg-paper-2 px-3 py-1 text-sm font-semibold">{k.days} {dict.katha.days}</p>
      <Link href={localePath(locale, `/katha/${k.slug}`)} className="mt-4 font-semibold text-brand after:absolute after:inset-0">
        {dict.cta.details} →
      </Link>
    </article>
  );
}

export function SevaCard({ s, locale, index }: { s: Seva; locale: Locale; index: number }) {
  return (
    <article id={s.slug} className="reveal relative scroll-mt-24 border-t-2 border-gold pt-6">
      <span className="font-display text-5xl text-gold/50">{deva(index + 1, locale)}</span>
      <h3 className="mt-2 font-display text-2xl text-accent">{t(s.name, locale)}</h3>
      <p className="mt-2 text-ink-soft">{t(s.summary, locale)}</p>
      <ul className="mt-4 space-y-1.5">
        {s.points.map((pt) => (
          <li key={pt.hi} className="flex gap-2"><span className="text-gold" aria-hidden>✦</span>{t(pt, locale)}</li>
        ))}
      </ul>
    </article>
  );
}
