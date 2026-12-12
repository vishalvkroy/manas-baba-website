import Image from "next/image";
import { meta } from "@/content/meta";
import Link from "@/components/Link";
import { localePath, t } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { getLocale } from "@/i18n/server";
import { getEventsSplit, getGallery, getHomeMessage, getKathas, getProfile, getSeva, getSpotlight, getStates, getToday, getVideos } from "@/lib/content";
import { photos } from "@/content/photos";
import { pageMetadata } from "@/lib/seo";
import { Section } from "@/components/Section";
import { EventCard, eventStatus } from "@/components/EventCard";
import { Divider, Eyebrow, FolioCorners } from "@/components/Ornament";
import { Hero } from "@/components/Hero";
import { Spotlight } from "@/components/Promo";
import { MessageBlock } from "@/components/MessageBlock";
import { VideoFacade } from "@/components/VideoFacade";

export async function generateMetadata() {
  const locale = await getLocale();
  return pageMetadata({ locale, path: "/", description: meta.home[locale].description });
}

const copy = {
  hi: {
    intro: "परिचय", introTitle: "कथा के माध्यम से भक्ति, संस्कार और सेवा", areas: "कथा एवं प्रवचन के विषय", readMore: "पूरा परिचय पढ़ें",
    events: "कथा यात्रा", allEvents: "सभी आयोजन",
    teach: "आध्यात्मिक शिक्षाएँ", teachTitle: "शास्त्रों से जीवन तक", teachIntro: "भागवत, रामचरितमानस और सनातन परम्परा के प्रसंग, सरल भाषा में, हर पीढ़ी के लिए।", allTeach: "सभी शिक्षाएँ पढ़ें",
    media: "मीडिया", mediaTitle: "प्रवचन एवं झलकियाँ", allMedia: "सभी वीडियो एवं चित्र",
    close: "आइए, इस यात्रा से जुड़ें", closeText: "आगामी कथाएँ, शिक्षाएँ और आधिकारिक सूचनाएँ, एक ही स्थान पर।",
    closeLinks: [["/events", "आगामी आयोजन"], ["/katha", "कथा एवं प्रवचन"], ["/media", "संदेश एवं वीडियो"]] as const,
    gauCta: "अभियान से जुड़ें", allSeva: "सभी सेवा प्रकल्प देखें", gauKicker: "जन अभियान",
  },
  en: {
    intro: "Introduction", introTitle: "Devotion, values and service through katha", areas: "Areas of discourse", readMore: "Read his full story",
    events: "Katha yatra", allEvents: "All events",
    teach: "Spiritual teachings", teachTitle: "From scripture to everyday life", teachIntro: "Stories from the Bhagwat, the Ramcharitmanas and Sanatan tradition, told simply, for every generation.", allTeach: "Read all teachings",
    media: "Media", mediaTitle: "Pravachan and glimpses", allMedia: "All videos and photos",
    close: "Walk this path with us", closeText: "Upcoming kathas, teachings and official updates, all in one place.",
    closeLinks: [["/events", "Upcoming events"], ["/katha", "Katha and pravachan"], ["/media", "Messages and videos"]] as const,
    gauCta: "Join the campaign", allSeva: "See all seva projects", gauKicker: "A people's campaign",
  },
} as const;

export default async function Home() {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const c = copy[locale];
  const [p, kathas, { upcoming }, states, seva, videos, gallery, spot, message, today] = await Promise.all([
    getProfile(), getKathas(), getEventsSplit(), getStates(), getSeva("gau"), getVideos(), getGallery(), getSpotlight("home"), getHomeMessage(), getToday(),
  ]);
  const kathaName = (slug: string) => { const k = kathas.find((x) => x.slug === slug); return k ? t(k.name, locale) : undefined; };
  const stateName = (slug: string) => t(states.find((s) => s.slug === slug)?.name ?? { hi: slug }, locale);
  const num = (n: number) => n.toLocaleString(locale === "hi" ? "hi-IN-u-nu-deva" : "en-IN", { minimumIntegerDigits: 2 });

  return (
    <>
      <Hero locale={locale} profile={p} next={upcoming[0]} katha={kathas.find((k) => k.slug === upcoming[0]?.katha)} stateName={upcoming[0] && stateName(upcoming[0].state)} />

      {spot && <Spotlight spot={spot} locale={locale} stateName={stateName} />}

      {message && (
        <section className="grain relative isolate overflow-hidden border-y border-gold/30 bg-paper-2">
          <div className="px-4 py-16 sm:py-20"><MessageBlock m={message} locale={locale} /></div>
        </section>
      )}

      {/* Introduction: magazine spread, portrait left, story right. */}
      <section id="intro" aria-labelledby="intro-h" className="relative">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <figure className="reveal relative mx-auto w-full max-w-sm">
            <div className="folio bg-card p-3"><FolioCorners />
              <div className="overflow-hidden">
                <Image src={photos.about.src} alt={t(photos.about.alt, locale)} placeholder="blur" sizes="(min-width: 1024px) 384px, 90vw" className="reveal-img img-warm aspect-[3/4] w-full object-cover object-top" />
              </div>
            </div>
            <span className="absolute -bottom-6 -right-4 hidden bg-accent px-5 py-3 font-display text-lg italic text-paper shadow-xl sm:block">{dict.greeting}</span>
          </figure>
          <div className="reveal">
            <Eyebrow className="justify-start">{c.intro}</Eyebrow>
            <h2 id="intro-h" className="h-section mt-4 text-accent">{c.introTitle}</h2>
            {/* Drop cap on the opening line, as in a printed edition. */}
            {/* Drop cap only for Latin: ::first-letter would split a Devanagari syllable. */}
            <p className={`prose-measure mt-6 text-lg leading-relaxed text-ink ${locale === "en" ? "first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-6xl first-letter:leading-[0.85] first-letter:text-saffron" : ""}`}>
              {t(p.shortBio, locale)}
            </p>
            <h3 className="kicker mt-10 text-gold-ink">{c.areas}</h3>
            <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
              {kathas.map((k) => (
                <li key={k.slug} className="border-b border-line">
                  <Link href={localePath(locale, `/katha/${k.slug}`)} className="group flex items-center justify-between py-3 font-display text-xl text-accent hover:text-brand">
                    {t(k.name, locale)}<span className="arr text-base text-gold" aria-hidden>→</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href={localePath(locale, "/about")} className="link-arrow mt-8">{c.readMore} <span className="arr" aria-hidden>→</span></Link>
          </div>
        </div>
      </section>

      <Section id="upcoming" tone="warm" align="left" eyebrow={c.events} title={dict.home.upcoming}
        action={<Link href={localePath(locale, "/events")} className="link-arrow">{c.allEvents} <span className="arr" aria-hidden>→</span></Link>}>
        {upcoming.length ? (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {upcoming.slice(0, 3).map((e) => (
              <li key={e.slug}><EventCard e={e} locale={locale} stateName={stateName(e.state)} katha={kathaName(e.katha)} status={eventStatus(e, today)} /></li>
            ))}
          </ul>
        ) : (
          <p className="text-ink-soft">{dict.events.none}</p>
        )}
      </Section>

      {/* Teachings: an index of scriptures, numbered like the contents page of a book. */}
      <Section id="teachings" eyebrow={c.teach} title={c.teachTitle} intro={c.teachIntro}>
        <p className="-mt-6 mb-10 text-center"><Link href={localePath(locale, "/teachings")} className="link-arrow">{c.allTeach} <span className="arr" aria-hidden>→</span></Link></p>
        <ol className="mx-auto max-w-4xl border-t border-gold/40">
          {kathas.map((k, i) => (
            <li key={k.slug} className="reveal border-b border-gold/40">
              <Link href={localePath(locale, `/katha/${k.slug}`)} className="group grid grid-cols-[3rem_1fr_auto] items-baseline gap-4 py-6 sm:grid-cols-[5rem_1fr_auto] sm:gap-8">
                <span className="font-display text-3xl text-gold-ink sm:text-4xl">{num(i + 1)}</span>
                <span>
                  <span className="block font-display text-2xl text-accent group-hover:text-brand sm:text-3xl">{t(k.name, locale)}</span>
                  <span className="mt-1 block text-ink-soft">{t(k.summary, locale)}</span>
                </span>
                <span className="arr text-xl text-brand" aria-hidden>→</span>
              </Link>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="mission" tone="dark" eyebrow={locale === "hi" ? "संकल्प" : "Our resolve"} title={dict.home.missionTitle}>
        <ol className="mx-auto grid max-w-5xl sm:grid-cols-2">
          {p.mission.map((m, i) => (
            <li key={m.hi} className="reveal flex gap-5 border-gold/25 p-6 sm:p-8 [&:nth-child(-n+2)]:sm:border-b [&:nth-child(odd)]:sm:border-r max-sm:[&:not(:last-child)]:border-b">
              <span className="font-display text-5xl leading-none text-gold">{num(i + 1)}</span>
              <span className="pt-1 font-display text-xl leading-relaxed sm:text-2xl">{t(m, locale)}</span>
            </li>
          ))}
        </ol>
      </Section>

      <section id="gau" className="relative overflow-hidden" aria-labelledby="gau-h">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:py-24 lg:grid-cols-[1fr_1.1fr]">
          <div className="reveal text-center lg:text-left">
            <Eyebrow className="lg:justify-start">{c.gauKicker}</Eyebrow>
            <h2 id="gau-h" className="h-display mt-4 text-accent">{t(seva[0].name, locale)}</h2>
            <p className="prose-measure mx-auto mt-4 text-lg text-ink-soft lg:mx-0">{t(seva[0].summary, locale)}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Link href={localePath(locale, "/gau-abhiyan")} className="btn btn-primary">{c.gauCta}</Link>
              <Link href={localePath(locale, "/gau-abhiyan#support")} className="btn btn-ghost">{dict.cta.support}</Link>
            </div>
          </div>
          <ul className="border-t border-gold/40">
            {seva.slice(1).map((s) => (
              <li key={s.slug} className="border-b border-gold/40">
                <Link href={localePath(locale, `/gau-abhiyan#${s.slug}`)} className="reveal group flex items-center gap-5 py-5">
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-2xl text-accent group-hover:text-brand">{t(s.name, locale)}</span>
                    <span className="block text-ink-soft">{t(s.summary, locale)}</span>
                  </span>
                  <span className="arr text-xl text-brand" aria-hidden>→</span>
                </Link>
              </li>
            ))}
            <li>
              <Link href={localePath(locale, "/seva")} className="link-arrow py-5">{c.allSeva} <span className="arr" aria-hidden>→</span></Link>
            </li>
          </ul>
        </div>
      </section>

      <Section id="media" tone="dark" eyebrow={c.media} title={c.mediaTitle}>
        <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <div className="reveal border border-gold/40 p-1.5">
            <VideoFacade id={videos[0]?.youtubeId ?? ""} title={videos[0] ? t(videos[0].title, locale) : ""} soon={dict.media.soon} />
            {videos[0] && <p className="px-2 pb-1 pt-3 font-display text-xl">{t(videos[0].title, locale)}</p>}
          </div>
          <ul className="grid grid-cols-2 gap-3 self-start">
            {gallery.slice(0, 4).map((ph) => (
              <li key={ph.src.src} className="reveal overflow-hidden border border-gold/30">
                <Image src={ph.src} alt={t(ph.alt, locale)} placeholder="blur" sizes="(min-width: 1024px) 200px, 45vw" className="img-warm aspect-square h-full w-full object-cover object-top" />
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-10 text-center"><Link href={localePath(locale, "/media")} className="btn btn-light">{c.allMedia} <span className="arr" aria-hidden>→</span></Link></p>
      </Section>

      {/* Closing invitation. */}
      <section className="grain relative isolate overflow-hidden bg-paper-2">
        <div className="mx-auto max-w-4xl px-4 py-20 sm:py-28">
          <div className="folio bg-paper px-6 py-12 text-center sm:px-14"><FolioCorners />
            <Eyebrow>{dict.greeting}</Eyebrow>
            <h2 className="h-display mt-4 text-accent">{c.close}</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-ink-soft">{c.closeText}</p>
            <div className="mt-6"><Divider /></div>
            <ul className="mx-auto mt-6 flex max-w-2xl flex-wrap justify-center gap-x-8 gap-y-3">
              {c.closeLinks.map(([path, label]) => (
                <li key={path}><Link href={localePath(locale, path)} className="link-arrow">{label} <span className="arr" aria-hidden>→</span></Link></li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link href={localePath(locale, "/katha-aayojan#book")} className="btn btn-primary">{dict.cta.book}</Link>
              <a href={`https://wa.me/${p.whatsapp}`} rel="noopener" className="btn btn-ghost">{dict.cta.whatsapp}</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
