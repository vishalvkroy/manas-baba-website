import Link from "next/link";
import { localePath, t, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import type { Katha, KathaEvent, Seva } from "@/content/types";
import { dateRange, dayMonth } from "@/lib/format";
import { Lotus } from "./Ornament";

export function EventCard({ e, locale, stateName }: { e: KathaEvent; locale: Locale; stateName: string }) {
  const { day, month } = dayMonth(e.start, locale);
  return (
    <article className="reveal flex gap-4 rounded-2xl border border-line bg-card p-4 shadow-sm">
      <div className="flex w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-brand text-brand-ink" aria-hidden>
        <span className="text-2xl font-semibold leading-none">{day}</span>
        <span className="text-sm">{month}</span>
      </div>
      <div className="min-w-0">
        <h3 className="font-display text-xl leading-snug">
          <Link href={localePath(locale, `/events/${e.slug}`)} className="hover:text-brand">{t(e.title, locale)}</Link>
        </h3>
        <p className="text-ink-soft">{dateRange(e.start, e.end, locale)}</p>
        <p className="text-ink-soft">{t(e.city, locale)}, {stateName}</p>
      </div>
    </article>
  );
}

export function KathaCard({ k, locale }: { k: Katha; locale: Locale }) {
  const dict = getDictionary(locale);
  return (
    <article className="reveal group flex flex-col rounded-2xl border border-line bg-card p-6 shadow-sm transition-transform hover:-translate-y-1">
      <Lotus className="h-8 w-12 text-gold" />
      <h3 className="mt-3 font-display text-2xl text-accent">{t(k.name, locale)}</h3>
      <p className="mt-2 flex-1 text-ink-soft">{t(k.summary, locale)}</p>
      <p className="mt-3 text-sm font-semibold">{dict.katha.duration}: {k.days} {dict.katha.days}</p>
      <Link href={localePath(locale, `/katha/${k.slug}`)} className="mt-4 font-semibold text-brand group-hover:underline">
        {dict.cta.details} →
      </Link>
    </article>
  );
}

export function SevaCard({ s, locale }: { s: Seva; locale: Locale }) {
  return (
    <article id={s.slug} className="reveal scroll-mt-24 rounded-2xl border border-line bg-card p-6 shadow-sm">
      <h3 className="font-display text-2xl text-accent">{t(s.name, locale)}</h3>
      <p className="mt-2 text-ink-soft">{t(s.summary, locale)}</p>
      <ul className="mt-4 space-y-1.5">
        {s.points.map((pt) => (
          <li key={pt.hi} className="flex gap-2"><span className="text-gold" aria-hidden>✦</span>{t(pt, locale)}</li>
        ))}
      </ul>
    </article>
  );
}
