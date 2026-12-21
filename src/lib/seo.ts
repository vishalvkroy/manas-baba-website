import type { Metadata } from "next";
import { localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { SITE_URL } from "./site";

type PageMeta = { locale: Locale; path: string; title?: string; description: string; image?: string;
  /** Keep this page out of search (thin or unreviewed content); links are still followed. */
  noindex?: boolean;
  /** The page exists in this language only (English pages for organisers abroad). */
  only?: Locale };

/** Per-page metadata with canonical URL and hreflang pairs for Hindi and English. */
export function pageMetadata({ locale, path, title, description, image, noindex, only }: PageMeta): Metadata {
  const dict = getDictionary(locale);
  const url = localePath(locale, path);
  return {
    // Long titles drop the " | site name" suffix so Google shows them whole (about 60 characters).
    title: title ? (title.length + dict.siteName.length + 3 > 62 ? { absolute: title } : title) : { absolute: `${dict.siteName} | ${dict.tagline}` },
    description,
    alternates: {
      canonical: url,
      languages: only
        ? { [only === "hi" ? "hi-IN" : "en"]: localePath(only, path), "x-default": localePath(only, path) }
        : { "hi-IN": localePath("hi", path), "en-IN": localePath("en", path), "x-default": localePath("hi", path) },
    },
    openGraph: {
      type: "website",
      url,
      siteName: dict.siteName,
      locale: locale === "hi" ? "hi_IN" : "en_IN",
      ...(!only && { alternateLocale: locale === "hi" ? "en_IN" : "hi_IN" }),
      title: title ?? dict.siteName,
      description,
      // Setting openGraph here replaces the inherited one, so fall back to the site card explicitly.
      images: [image ?? localePath(locale, "/opengraph-image")],
    },
    twitter: { card: "summary_large_image" },
    ...(noindex && { robots: { index: false, follow: true } }),
  };
}

export const abs = (path: string) => `${SITE_URL}${path}`;
