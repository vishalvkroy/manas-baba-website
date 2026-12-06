import Image from "next/image";
import Link from "next/link";
import { localePath, t } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { getLocale } from "@/i18n/server";
import { getEventsSplit, getGallery, getKathas, getProfile, getHomeMessage, getSeva, getSpotlight, getStates, getVideos } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { Section } from "@/components/Section";
import { EventRow, KathaCard } from "@/components/Cards";
import { Eyebrow, Lotus, Mandala } from "@/components/Ornament";
import { Hero } from "@/components/Hero";
import { Spotlight } from "@/components/Promo";
import { MessageBlock } from "@/components/MessageBlock";
import { VideoFacade } from "@/components/VideoFacade";

export async function generateMetadata() {
  const locale = await getLocale();
  const p = await getProfile();
  return pageMetadata({ locale, path: "/", description: t(p.shortBio, locale) });
}

export default async function Home() {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const [p, kathas, { upcoming }, states, seva, videos, gallery, spot, message] = await Promise.all([
    getProfile(), getKathas(), getEventsSplit(), getStates(), getSeva("gau"), getVideos(), getGallery(), getSpotlight("home"), getHomeMessage(),
  ]);
  const kathaName = (slug: string) => { const k = kathas.find((x) => x.slug === slug); return k ? t(k.name, locale) : undefined; };
  const stateName = (slug: string) => t(states.find((s) => s.slug === slug)?.name ?? { hi: slug }, locale);

  return (
    <>
      <Hero locale={locale} profile={p} next={upcoming[0]} katha={kathas.find((k) => k.slug === upcoming[0]?.katha)} stateName={upcoming[0] && stateName(upcoming[0].state)}
        ribbon={[...kathas, ...seva].map((x) => t(x.name, locale))}
      />

      {spot && <Spotlight spot={spot} locale={locale} stateName={stateName} />}

      {message && (
        <section className="grain relative isolate overflow-hidden bg-paper-2">
          <div className="px-4 py-16 sm:py-20"><MessageBlock m={message} locale={locale} /></div>
        </section>
      )}

      <Section id="upcoming" eyebrow={locale === "hi" ? "कथा यात्रा" : "Katha yatra"} title={dict.home.upcoming}>
        {upcoming.length ? (
          <ul className="mx-auto max-w-4xl">
            {upcoming.slice(0, 4).map((e) => (
              <EventRow key={e.slug} e={e} locale={locale} stateName={stateName(e.state)} katha={kathaName(e.katha)} />
            ))}
          </ul>
        ) : (
          <p className="text-center text-ink-soft">{dict.events.none}</p>
        )}
        <p className="mt-10 text-center"><Link href={localePath(locale, "/events")} className="btn btn-ghost">{dict.cta.allEvents} →</Link></p>
      </Section>

      <Section id="katha" tone="warm" eyebrow={locale === "hi" ? "कथा एवं प्रवचन" : "Katha and pravachan"} title={locale === "hi" ? "अपने नगर में कथा आयोजित करें" : "Host a katha in your town"}>
        {/* Phones: a swipeable row with snap points. Larger screens: a grid. */}
        <div className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 pt-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4 [&>*]:w-[78%] [&>*]:shrink-0 [&>*]:snap-center sm:[&>*]:w-auto">
          {kathas.map((k, i) => <KathaCard key={k.slug} k={k} locale={locale} index={i} />)}
        </div>
      </Section>

      <Section id="mission" tone="dark" eyebrow={locale === "hi" ? "संकल्प" : "Our resolve"} title={dict.home.missionTitle}>
        <ol className="mx-auto grid max-w-5xl sm:grid-cols-2">
          {p.mission.map((m, i) => (
            <li key={m.hi} className="reveal flex gap-5 border-gold/25 p-6 sm:p-8 [&:nth-child(-n+2)]:sm:border-b [&:nth-child(odd)]:sm:border-r max-sm:[&:not(:last-child)]:border-b">
              <span className="font-display text-5xl leading-none text-gold">{(i + 1).toLocaleString(locale === "hi" ? "hi-IN-u-nu-deva" : "en-IN")}</span>
              <span className="pt-1 font-display text-xl leading-relaxed sm:text-2xl">{t(m, locale)}</span>
            </li>
          ))}
        </ol>
      </Section>

      <section id="gau" className="relative overflow-hidden" aria-labelledby="gau-h">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:py-24 lg:grid-cols-[1fr_1.1fr]">
          <div className="reveal text-center lg:text-left">
            <Eyebrow className="lg:justify-start">{locale === "hi" ? "जन अभियान" : "A people's campaign"}</Eyebrow>
            <h2 id="gau-h" className="h-display mt-3 text-accent">{t(seva[0].name, locale)}</h2>
            <p className="mt-4 text-lg text-ink-soft">{t(seva[0].summary, locale)}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Link href={localePath(locale, "/gau-abhiyan")} className="btn btn-primary">{locale === "hi" ? "अभियान से जुड़ें" : "Join the campaign"}</Link>
              <Link href={localePath(locale, "/gau-abhiyan#support")} className="btn btn-ghost">{dict.cta.support}</Link>
            </div>
          </div>
          <ul className="space-y-4">
            {seva.slice(1).map((s) => (
              <li key={s.slug}>
                <Link href={localePath(locale, `/gau-abhiyan#${s.slug}`)} className="reveal group flex items-center gap-5 rounded-2xl border border-line bg-card p-5 transition-colors hover:border-gold">
                  <Lotus className="h-10 w-14 shrink-0 text-gold" />
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-xl text-accent">{t(s.name, locale)}</span>
                    <span className="block text-ink-soft">{t(s.summary, locale)}</span>
                  </span>
                  <span className="text-xl text-brand transition-transform group-hover:translate-x-1" aria-hidden>→</span>
                </Link>
              </li>
            ))}
            <li>
              <Link href={localePath(locale, "/seva")} className="reveal group flex items-center gap-5 rounded-2xl border border-dashed border-gold/60 p-5 hover:bg-paper-2">
                <span className="flex-1 font-semibold">{locale === "hi" ? "सभी सेवा प्रकल्प देखें" : "See all seva projects"}</span>
                <span className="text-xl text-brand transition-transform group-hover:translate-x-1" aria-hidden>→</span>
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <Section id="video" tone="dark" eyebrow={locale === "hi" ? "प्रवचन" : "Pravachan"} title={dict.home.videoTitle}>
        <div className="mx-auto max-w-4xl rounded-[1.75rem] border border-gold/40 p-2 shadow-2xl">
          <VideoFacade id={videos[0]?.youtubeId ?? ""} title={videos[0] ? t(videos[0].title, locale) : ""} soon={dict.media.soon} />
        </div>
        <p className="mt-8 text-center"><Link href={localePath(locale, "/media")} className="btn border-[1.5px] border-gold/70 text-paper hover:bg-white/10">{dict.media.videos} →</Link></p>
      </Section>

      <Section id="glimpses" eyebrow={locale === "hi" ? "झलकियाँ" : "Glimpses"} title={locale === "hi" ? "कथा एवं सत्संग के क्षण" : "Moments from katha and satsang"}>
        {/* Bento: one tall feature photo and four smaller ones. Two columns on phones. */}
        <ul className="mx-auto grid max-w-5xl grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-2">
          {gallery.slice(0, 5).map((ph, i) => (
            <li key={ph.src.src} className={`reveal overflow-hidden rounded-2xl ${i === 0 ? "col-span-2 row-span-2 md:col-span-2" : ""}`}>
              <Image
                src={ph.src} alt={t(ph.alt, locale)} placeholder="blur"
                sizes={i === 0 ? "(min-width: 768px) 512px, 100vw" : "(min-width: 768px) 256px, 50vw"}
                className={`h-full w-full object-cover ${i === 0 ? "aspect-square object-[50%_70%]" : "aspect-[4/5] object-top"}`}
              />
            </li>
          ))}
        </ul>
        <p className="mt-8 text-center"><Link href={`${localePath(locale, "/media")}#photos`} className="btn btn-ghost">{locale === "hi" ? "सभी चित्र देखें" : "See all photos"} →</Link></p>
      </Section>

      <section className="grain relative isolate overflow-hidden bg-paper-2">
        <Mandala className="pointer-events-none absolute left-1/2 top-1/2 -z-10 w-[42rem] -translate-x-1/2 -translate-y-1/2 text-gold/15" />
        <div className="mx-auto max-w-3xl px-4 py-20 text-center">
          <Eyebrow>{dict.greeting}</Eyebrow>
          <h2 className="h-display mt-3 text-accent">{dict.form.title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-ink-soft">{dict.form.intro}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href={localePath(locale, "/contact#book")} className="btn btn-primary">{dict.cta.book}</Link>
            <a href={`https://wa.me/${p.whatsapp}`} rel="noopener" className="btn btn-ghost">{dict.cta.whatsapp}</a>
          </div>
        </div>
      </section>
    </>
  );
}
