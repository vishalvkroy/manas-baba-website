import Image from "next/image";
import Link from "next/link";
import { localePath, t, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import type { KathaEvent } from "@/content/types";
import { dateRange, dayMonth, prettyPhone } from "@/lib/format";
import { Eyebrow, Mandala } from "./Ornament";

/**
 * Spotlight for an upcoming event with a poster: the poster beside the dates, programme
 * and one-tap call. Server-rendered, no client JS.
 */
export function FeaturedEvent({ e, locale, stateName, headingLevel = "h2", eyebrow, note }: {
  e: KathaEvent; locale: Locale; stateName: string; headingLevel?: "h2" | "h3";
  /** Banner heading and line from the Studio, shown in place of "Featured event" and the summary. */
  eyebrow?: string; note?: string;
}) {
  const dict = getDictionary(locale);
  const H = headingLevel;
  const href = localePath(locale, `/events/${e.slug}`);
  const { day, month } = dayMonth(e.start, locale);

  return (
    <section aria-labelledby={`${e.slug}-h`} className="section-dark relative isolate overflow-hidden text-paper">
      <Mandala className="mandala-spin pointer-events-none absolute -left-48 top-1/2 -z-10 w-[40rem] -translate-y-1/2 text-gold/10" />
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        {e.poster && (
          <a href={e.poster.src.src} className="reveal group block rounded-2xl border border-gold/50 bg-black/20 p-2 shadow-2xl" aria-label={dict.events.fullPoster}>
            <Image
              src={e.poster.src} alt={t(e.poster.alt, locale)} placeholder="blur"
              sizes="(min-width: 1024px) 600px, 100vw"
              className="h-auto w-full rounded-xl transition-transform duration-500 group-hover:scale-[1.01]"
            />
            <span className="mt-2 block pb-1 text-center text-sm text-paper/75 group-hover:text-gold">{dict.events.fullPoster} ↗</span>
          </a>
        )}

        <div className="reveal">
          <Eyebrow className="lg:justify-start">{eyebrow ?? dict.events.featured}</Eyebrow>
          <H id={`${e.slug}-h`} className="h-section mt-3 text-center text-paper lg:text-left">{t(e.title, locale)}</H>
          {(note ?? e.summary) && <p className="mt-4 text-center text-lg text-paper/80 lg:text-left">{note ?? t(e.summary!, locale)}</p>}

          <div className="mt-6 flex items-stretch overflow-hidden rounded-2xl border border-gold/40 bg-white/5">
            <span className="flex w-20 shrink-0 flex-col items-center justify-center bg-brand text-brand-ink">
              <span className="text-3xl font-semibold leading-none">{day}</span>
              <span className="text-sm">{month}</span>
            </span>
            <span className="min-w-0 flex-1 px-4 py-3">
              <span className="block text-lg font-semibold">{dateRange(e.start, e.end, locale)}</span>
              <span className="block text-paper/80">{t(e.venue, locale)}, {t(e.city, locale)} ({stateName})</span>
            </span>
          </div>

          {e.programme && (
            <ol className="mt-6 space-y-3 border-l-2 border-gold/50 pl-5">
              {e.programme.map((item) => (
                <li key={item.what.hi} className="relative">
                  <span className="absolute -left-[1.72rem] top-1.5 h-3 w-3 rounded-full border-2 border-gold bg-[var(--hero-1)]" aria-hidden />
                  <span className="block text-sm font-semibold text-gold">{t(item.when, locale)}</span>
                  <span className="block font-display text-xl">{t(item.what, locale)}</span>
                </li>
              ))}
            </ol>
          )}

          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <Link href={href} className="btn btn-primary">{dict.cta.details} →</Link>
            {e.contact && (
              <a href={`tel:+${e.contact}`} className="btn border-[1.5px] border-gold/70 text-paper hover:bg-white/10">
                {dict.cta.call} {prettyPhone(e.contact)}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
