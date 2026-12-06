import Image from "next/image";
import Link from "next/link";
import { localePath, t, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import type { KathaEvent } from "@/content/types";
import { dateRange, dayMonth } from "@/lib/format";
import { FolioCorners } from "./Ornament";

export type EventStatus = "upcoming" | "live" | "past";

/** Status from IST dates: live through the last day, past after it. */
export const eventStatus = (e: Pick<KathaEvent, "start" | "end">, today: string): EventStatus =>
  e.end < today ? "past" : e.start <= today ? "live" : "upcoming";

const statusLabel = {
  hi: { upcoming: "आगामी", live: "जारी है", past: "सम्पन्न" },
  en: { upcoming: "Upcoming", live: "On now", past: "Concluded" },
} as const;

/**
 * Event card with fixed 4:5 artwork, so every card in a grid lines up. Without a poster the
 * artwork is a typeset manuscript panel with the date, never a stock image.
 */
export function EventCard({ e, locale, stateName, katha, status, priority = false }: {
  e: KathaEvent; locale: Locale; stateName: string; katha?: string; status: EventStatus; priority?: boolean;
}) {
  const dict = getDictionary(locale);
  const { day, month } = dayMonth(e.start, locale);
  const href = localePath(locale, `/events/${e.slug}`);
  return (
    <article className="reveal group relative flex h-full flex-col overflow-hidden rounded-md border border-line bg-card transition-shadow duration-300 hover:shadow-[0_24px_50px_-30px_rgb(84_43_42/.6)]">
      <div className="relative aspect-[4/5] overflow-hidden bg-paper-2">
        {e.poster ? (
          <Image
            src={e.poster.src} alt={t(e.poster.alt, locale)} placeholder="blur" priority={priority}
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 92vw"
            // Landscape posters are shown whole on a sandstone mat instead of being cropped.
            className={`zoom-img h-full w-full ${e.poster.src.width > e.poster.src.height ? "object-contain p-3" : "img-warm object-cover object-top"}`}
          />
        ) : (
          <div className="absolute inset-4" aria-hidden>
            <div className="folio flex h-full flex-col items-center justify-center bg-paper text-center"><FolioCorners />
              <span className="font-display text-7xl leading-none text-accent">{day}</span>
              <span className="kicker mt-2 text-gold-ink">{month}</span>
              <span className="mt-6 h-px w-12 bg-gold/60" />
              <span className="mt-6 px-6 font-display text-2xl text-accent">{katha}</span>
              <span className="mt-2 px-6 text-sm text-ink-soft">{t(e.city, locale)}</span>
            </div>
          </div>
        )}
        <span className={`absolute left-3 top-3 rounded-sm px-2.5 py-1 text-xs font-semibold ${status === "live" ? "bg-forest text-paper" : status === "past" ? "bg-ink/70 text-paper" : "bg-paper/95 text-accent"}`}>
          {statusLabel[locale][status]}
        </span>
        {e.featured && status !== "past" && (
          <span className="absolute right-3 top-3 rounded-sm bg-brand px-2.5 py-1 text-xs font-semibold text-brand-ink">{dict.events.featured}</span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="kicker text-gold-ink">{katha}</p>
        <h3 className="mt-2 font-display text-2xl leading-snug text-accent">
          {/* The whole card is clickable through this link's ::after. */}
          <Link href={href} className="after:absolute after:inset-0">{t(e.title, locale)}</Link>
        </h3>
        <dl className="mt-3 space-y-1 text-[0.95rem] text-ink-soft">
          <div><dt className="sr-only">{dict.events.dates}</dt><dd>{dateRange(e.start, e.end, locale)}</dd></div>
          <div><dt className="sr-only">{dict.events.venue}</dt><dd>{t(e.venue, locale)}, {t(e.city, locale)} ({stateName})</dd></div>
        </dl>
        {e.summary && <p className="mt-3 line-clamp-2 text-[0.95rem] text-ink-soft">{t(e.summary, locale)}</p>}
        <span className="link-arrow mt-auto pt-5">{dict.cta.details} <span className="arr" aria-hidden>→</span></span>
      </div>
    </article>
  );
}
