import Link from "next/link";
import { localePath, t } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { getLocale } from "@/i18n/server";
import { getGallery, getMessages, getProfile, getTeachings, getVideos } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { PageHeader, Section } from "@/components/Section";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { VideoFacade } from "@/components/VideoFacade";
import { Gallery } from "@/components/Gallery";
import { MessageBlock } from "@/components/MessageBlock";
import { MediaFilter } from "@/components/MediaFilter";

const intro = { hi: "प्रवचन वीडियो, कथा की झलकियाँ एवं समाचार।", en: "Pravachan videos, katha photos and news." };

const lib = {
  hi: {
    title: "मीडिया संग्रह", search: "वीडियो या फोटो खोजें…", all: "सभी", none: "कुछ नहीं मिला। दूसरा शब्द आज़माएँ।",
    results: "{n} परिणाम",
    chips: { video: "सभी वीडियो", "video:katha": "कथा", "video:pravachan": "प्रवचन", "video:bhajan": "भजन", "video:short": "छोटी क्लिप", photo: "सभी फोटो", "photo:katha": "कथा की झलकियाँ", "photo:darshan": "दर्शन", "photo:portrait": "चित्र" },
    teach: "आध्यात्मिक शिक्षाएँ पढ़ें",
  },
  en: {
    title: "Media library", search: "Search videos or photos…", all: "All", none: "Nothing found. Try another word.",
    results: "{n} results",
    chips: { video: "All videos", "video:katha": "Katha", "video:pravachan": "Pravachan", "video:bhajan": "Bhajan", "video:short": "Short clips", photo: "All photos", "photo:katha": "Katha moments", "photo:darshan": "Darshan", "photo:portrait": "Portraits" },
    teach: "Read spiritual teachings",
  },
} as const;

export async function generateMetadata() {
  const locale = await getLocale();
  return pageMetadata({ locale, path: "/media", title: getDictionary(locale).media.title, description: intro[locale] });
}

export default async function Media() {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const [videos, gallery, p, messages, teachings] = await Promise.all([getVideos(), getGallery(), getProfile(), getMessages(), getTeachings()]);
  const L = lib[locale];
  // Only offer filters that would show something.
  const present = new Set([...videos.flatMap((v) => (v.kind ? ["video", `video:${v.kind}`] : ["video"])), ...gallery.flatMap((g) => ["photo", `photo:${g.kind}`])]);
  const chips = (Object.keys(L.chips) as (keyof typeof L.chips)[]).filter((k) => present.has(k)).map((k) => ({ value: k, label: L.chips[k] }));
  return (
    <>
      <PageHeader title={dict.media.title} intro={intro[locale]}>
        <Breadcrumbs locale={locale} items={[{ name: dict.media.title, path: "/media" }]} />
      </PageHeader>
      {messages.length > 0 && (
        <Section id="messages" tone="warm" title={locale === "hi" ? "महाराज जी के संदेश" : "Messages from Maharaj ji"}>
          <div className="space-y-20">
            {messages.map((m) => <MessageBlock key={m.id} m={m} locale={locale} eyebrow={false} headingLevel="h3" />)}
          </div>
        </Section>
      )}
      <Section id="library" title={L.title}>
        <MediaFilter chips={chips} labels={{ search: L.search, all: L.all, none: L.none, results: L.results }}>
          <div data-block>
            <h3 id="videos" className="mb-6 scroll-mt-24 font-display text-2xl text-accent">{dict.media.videos}</h3>
            <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {videos.map((v, i) => (
                <li key={v.youtubeId || i} className="reveal" data-cat={`video:${v.kind ?? "other"}`} data-q={`${v.title.hi} ${v.title.en ?? ""}`.toLowerCase()}>
                  <VideoFacade id={v.youtubeId} title={t(v.title, locale)} soon={dict.media.soon} />
                  <p className="mt-2 font-semibold">{t(v.title, locale)}</p>
                </li>
              ))}
            </ul>
            {p.social.youtube && (
              <p className="mt-10 text-center">
                <a href={`${p.social.youtube.replace(/\/$/, "")}?sub_confirmation=1`} rel="noopener" className="btn btn-primary">
                  {locale === "hi" ? "YouTube चैनल सब्सक्राइब करें" : "Subscribe on YouTube"}
                </a>
              </p>
            )}
          </div>
          <div data-block className="mt-16">
            <h3 id="photos" className="mb-6 scroll-mt-24 font-display text-2xl text-accent">{dict.media.photos}</h3>
            <Gallery locale={locale} items={gallery} searchable />
          </div>
        </MediaFilter>
      </Section>
      {teachings.length > 0 && (
        <p className="pb-16 text-center"><Link href={localePath(locale, "/teachings")} className="link-arrow">{L.teach} <span className="arr" aria-hidden>→</span></Link></p>
      )}
    </>
  );
}
