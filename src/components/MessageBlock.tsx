import Link from "@/components/Link";
import { getImageProps } from "next/image";
import { photos } from "@/content/photos";
import { localePath, t, type Locale } from "@/i18n/config";
import type { Message } from "@/content/types";
import { abs } from "@/lib/seo";
import { Eyebrow } from "./Ornament";
import { VideoFacade } from "./VideoFacade";

const copy = {
  hi: { eyebrow: "महाराज जी का संदेश", event: "आयोजन देखें", share: "व्हाट्सऐप पर भेजें", soon: "वीडियो जल्द" },
  en: { eyebrow: "A message from Maharaj ji", event: "See the event", share: "Send on WhatsApp", soon: "Video coming soon" },
} as const;

const longDate = (iso: string, locale: Locale) =>
  new Intl.DateTimeFormat(locale === "hi" ? "hi-IN" : "en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" }).format(new Date(iso));

/** Shown before play when a message has no cover picture: an optimised photo, not the video's first frame. */
const fallbackPoster = () => getImageProps({ src: photos.about.src, alt: "", width: 750, quality: 60 }).props.src;

/**
 * The player: phone videos play natively from the CDN (no player JS); YouTube loads only on tap.
 * preload="none" keeps the video off the network until someone presses play.
 */
export function MessageVideo({ m, locale }: { m: Message; locale: Locale }) {
  if (m.videoUrl) {
    return (
      <video
        controls playsInline preload="none" poster={m.cover?.src ?? fallbackPoster()}
        src={m.videoUrl}
        aria-label={t(m.title, locale)}
        className="mx-auto block max-h-[78vh] w-full rounded-2xl bg-black object-contain"
      />
    );
  }
  return m.youtubeId ? <VideoFacade id={m.youtubeId} title={t(m.title, locale)} soon={copy[locale].soon} /> : null;
}

/**
 * A message with its video beside the text. `id` anchors it on the media page so it can be
 * shared as a link; the WhatsApp button shares that link.
 */
export function MessageBlock({ m, locale, eyebrow = true, headingLevel = "h2", eventLink = true }: {
  m: Message; locale: Locale; eyebrow?: boolean; headingLevel?: "h2" | "h3";
  /** Off on the event's own page. */
  eventLink?: boolean;
}) {
  const c = copy[locale];
  const H = headingLevel;
  const hasVideo = Boolean(m.videoUrl || m.youtubeId);
  const anchor = `msg-${m.id.replace(/[^\w-]/g, "")}`;
  const link = abs(`${localePath(locale, "/media")}#${anchor}`);
  const share = `https://wa.me/?text=${encodeURIComponent(`${t(m.title, locale)}\n${link}`)}`;

  return (
    <article id={anchor} aria-labelledby={`${anchor}-h`} className={`mx-auto grid scroll-mt-24 items-center gap-8 ${hasVideo ? (m.youtubeId ? "max-w-5xl lg:grid-cols-[1.4fr_1fr]" : "max-w-4xl md:grid-cols-[minmax(0,20rem)_1fr]") : "max-w-2xl"}`}>
      {hasVideo && (
        <div className="reveal rounded-[1.4rem] border border-gold/50 bg-black/30 p-1.5 shadow-2xl">
          <MessageVideo m={m} locale={locale} />
        </div>
      )}
      <div className="reveal text-center md:text-left">
        {eyebrow && <Eyebrow className="md:justify-start">{c.eyebrow}</Eyebrow>}
        <H id={`${anchor}-h`} className="h-section mt-3 text-accent">{t(m.title, locale)}</H>
        <p className="mt-2 text-sm font-semibold text-ink-soft"><time dateTime={m.date}>{longDate(m.date, locale)}</time></p>
        {m.text && <p className="mt-4 whitespace-pre-line text-lg leading-relaxed text-ink-soft">{t(m.text, locale)}</p>}
        <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
          {eventLink && m.eventSlug && <Link href={localePath(locale, `/events/${m.eventSlug}`)} className="btn btn-primary">{c.event} →</Link>}
          <a href={share} rel="noopener" className="btn btn-ghost">{c.share}</a>
        </div>
      </div>
    </article>
  );
}
