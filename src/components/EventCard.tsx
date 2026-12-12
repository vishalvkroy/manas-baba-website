import Image from "next/image";
import Link from "@/components/Link";
import { localePath, t, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import type { KathaEvent } from "@/content/types";
import { dateRange, dayMonth } from "@/lib/format";
import { kathaArt } from "@/content/katha-art";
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
 * artwork is a photo of Maharaj Ji at katha with the date in a jharokha panel, never a stock image.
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
          // No poster: a vyaspeeth photo under a toran, with the date in a gold-framed jharokha.
          <div className="absolute inset-0 bg-accent" aria-hidden>
            <Image
              src={kathaArt(e.katha, e.slug)} alt="" placeholder="blur" priority={priority}
              sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 92vw"
              className="zoom-img img-warm !h-[66%] w-full object-cover object-[50%_35%]"
            />
            <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,var(--color-accent)_66%)]" />
            <span className="toran-strip absolute inset-x-0 top-0 h-12" />
            <div className="absolute inset-x-7 bottom-5 top-[54%]"><div className="folio flex h-full flex-col items-center justify-center bg-accent/80 text-center text-paper"><FolioCorners />
              <span className="font-display text-5xl leading-none">{day}</span>
              <span className="kicker mt-1.5 text-gold">{month}</span>
              <span className="mt-3 h-px w-10 bg-gold/70" />
              <span className="mt-3 px-5 font-display text-xl leading-snug">{katha}</span>
              <span className="mt-1 px-5 text-sm text-paper/80">{t(e.city, locale)}</span>
            </div></div>
          </div>
        )}
        <span className={`absolute left-3 ${e.poster ? "top-3" : "top-12"} rounded-sm px-2.5 py-1 text-xs font-semibold ${status === "live" ? "bg-forest text-paper" : status === "past" ? "bg-ink/70 text-paper" : "bg-paper/95 text-accent"}`}>
          {statusLabel[locale][status]}
        </span>
        {e.featured && status !== "past" && (
          <span className={`absolute right-3 ${e.poster ? "top-3" : "top-12"} rounded-sm bg-brand px-2.5 py-1 text-xs font-semibold text-brand-ink`}>{dict.events.featured}</span>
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
