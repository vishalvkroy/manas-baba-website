import Link from "next/link";
import { localePath, t } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { getLocale } from "@/i18n/server";
import { getEventsSplit, getKathas, getProfile, getSeva, getStates, getVideos } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { Section } from "@/components/Section";
import { EventCard, KathaCard } from "@/components/Cards";
import { Hero } from "@/components/Hero";
import { VideoFacade } from "@/components/VideoFacade";

export async function generateMetadata() {
  const locale = await getLocale();
  const p = await getProfile();
  return pageMetadata({ locale, path: "/", description: t(p.shortBio, locale) });
}

export default async function Home() {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const [p, kathas, { upcoming }, states, seva, videos] = await Promise.all([
    getProfile(), getKathas(), getEventsSplit(), getStates(), getSeva("gau"), getVideos(),
  ]);
  const stateName = (slug: string) => t(states.find((s) => s.slug === slug)?.name ?? { hi: slug }, locale);

  return (
    <>
      <Hero locale={locale} profile={p} next={upcoming[0]} katha={kathas.find((k) => k.slug === upcoming[0]?.katha)} stateName={upcoming[0] && stateName(upcoming[0].state)}
        ribbon={[...kathas, ...seva].map((x) => t(x.name, locale))}
      />

      <Section id="upcoming" title={dict.home.upcoming}>
        {upcoming.length ? (
          <div className="grid gap-4 md:grid-cols-3">
            {upcoming.slice(0, 3).map((e) => <EventCard key={e.slug} e={e} locale={locale} stateName={stateName(e.state)} />)}
          </div>
        ) : (
          <p className="text-center text-ink-soft">{dict.events.none}</p>
        )}
        <p className="mt-8 text-center"><Link href={localePath(locale, "/events")} className="btn btn-ghost">{dict.cta.allEvents}</Link></p>
      </Section>

      <Section id="katha" title={dict.home.kathaTitle} tone="warm">
        {/* Phones: a swipeable horizontal journey with snap points. Larger screens: a grid. */}
        <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4 [&>*]:w-[80%] [&>*]:shrink-0 [&>*]:snap-center sm:[&>*]:w-auto">
          {kathas.map((k) => <KathaCard key={k.slug} k={k} locale={locale} />)}
        </div>
      </Section>

      <Section id="mission" title={dict.home.missionTitle}>
        <ol className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2">
          {p.mission.map((m, i) => (
            <li key={m.hi} className="reveal flex gap-4 rounded-2xl border border-line bg-card p-5">
              <span className="font-display text-3xl text-gold">{(i + 1).toLocaleString(locale === "hi" ? "hi-IN-u-nu-deva" : "en-IN")}</span>
              <span className="pt-1">{t(m, locale)}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="gau" title={dict.home.sevaTitle} tone="warm">
        <div className="grid gap-5 md:grid-cols-3">
          {seva.map((s) => (
            <Link key={s.slug} href={localePath(locale, `/gau-abhiyan#${s.slug}`)} className="reveal rounded-2xl border border-line bg-card p-6 transition-transform hover:-translate-y-1">
              <h3 className="font-display text-2xl text-accent">{t(s.name, locale)}</h3>
              <p className="mt-2 text-ink-soft">{t(s.summary, locale)}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section id="video" title={dict.home.videoTitle}>
        <div className="mx-auto max-w-3xl">
          <VideoFacade id={videos[0]?.youtubeId ?? ""} title={videos[0] ? t(videos[0].title, locale) : ""} soon={dict.media.soon} />
        </div>
      </Section>

      <section className="bg-brand text-brand-ink">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-4 py-14 text-center">
          <p className="h-section">{dict.form.title}</p>
          <p className="max-w-xl opacity-90">{dict.form.intro}</p>
          <Link href={localePath(locale, "/contact#book")} className="btn bg-paper text-accent hover:bg-white">{dict.cta.book}</Link>
        </div>
      </section>
    </>
  );
}
