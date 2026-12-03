import { t } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { getLocale } from "@/i18n/server";
import { getGallery, getVideos } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { PageHeader, Section } from "@/components/Section";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { VideoFacade } from "@/components/VideoFacade";
import { Gallery } from "@/components/Gallery";

const intro = { hi: "प्रवचन वीडियो, कथा की झलकियाँ एवं समाचार।", en: "Pravachan videos, katha photos and news." };

export async function generateMetadata() {
  const locale = await getLocale();
  return pageMetadata({ locale, path: "/media", title: getDictionary(locale).media.title, description: intro[locale] });
}

export default async function Media() {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const [videos, gallery] = await Promise.all([getVideos(), getGallery()]);
  return (
    <>
      <PageHeader title={dict.media.title} intro={intro[locale]}>
        <Breadcrumbs locale={locale} items={[{ name: dict.media.title, path: "/media" }]} />
      </PageHeader>
      <Section id="videos" title={dict.media.videos}>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {videos.map((v, i) => (
            <figure key={v.youtubeId || i} className="reveal">
              <VideoFacade id={v.youtubeId} title={t(v.title, locale)} soon={dict.media.soon} />
              <figcaption className="mt-2 font-semibold">{t(v.title, locale)}</figcaption>
            </figure>
          ))}
        </div>
      </Section>
      <Section id="photos" title={dict.media.photos} tone="warm">
        <Gallery locale={locale} items={gallery} />
      </Section>
    </>
  );
}
