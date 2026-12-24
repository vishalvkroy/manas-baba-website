import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans, Mukta, Tiro_Devanagari_Hindi } from "next/font/google";
import { locales, localePath, t } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { getLocale } from "@/i18n/server";
import { getLiveWindows, getProfile, getPromos } from "@/lib/content";
import { abs } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AnnouncementBar } from "@/components/Promo";
import { LiveNow } from "@/components/LiveNow";
import { MobileBar } from "@/components/MobileBar";
import { JsonLd } from "@/components/JsonLd";
import { nameVariants, titles } from "@/content/data";
import "../globals.css";

// Self-hosted subsets, swap to avoid invisible text. Latin and Devanagari each get a body and a display face;
// the CSS stacks pick per glyph, so mixed Hindi/English lines render correctly. Only the Devanagari faces are
// preloaded: the site is Hindi-first, and preloading all six files held back the hero photo on mobile.
const body = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-body", display: "swap", preload: false });
const deva = Mukta({ subsets: ["devanagari"], weight: ["400", "600"], variable: "--font-deva", display: "swap" });
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], style: ["normal", "italic"], variable: "--font-serif", display: "swap", preload: false });
const display = Tiro_Devanagari_Hindi({ subsets: ["devanagari"], weight: "400", variable: "--font-display-deva", display: "swap" });

/**
 * Admin saves refresh pages at once (CMS tag). Otherwise pages re-render in the background at most
 * hourly, which picks up direct Studio edits and banner start/end dates. Hourly keeps R2 writes far
 * inside the free tier.
 */
export const revalidate = 3600;

export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export const viewport: Viewport = { themeColor: "#542b2a", width: "device-width", initialScale: 1 };

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: dict.siteName, template: `%s | ${dict.siteName}` },
    applicationName: dict.siteName,
    formatDetection: { telephone: false },
    robots: process.env.NEXT_PUBLIC_NOINDEX ? { index: false, follow: false } : undefined,
  };
}

const RELOAD_ON_CSS_ERROR = `addEventListener("error",function(e){var t=e.target;if(t&&t.tagName==="LINK"&&t.rel==="stylesheet"){try{if(sessionStorage.getItem("css-reload"))return;sessionStorage.setItem("css-reload","1")}catch(_){return}location.reload()}},true)`;

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const locale = await getLocale();
  const [p, [strip], live] = await Promise.all([getProfile(), getPromos("strip"), getLiveWindows()]);
  const dict = getDictionary(locale);
  return (
    <html lang={locale === "hi" ? "hi-IN" : "en-IN"} className={`${body.variable} ${deva.variable} ${serif.variable} ${display.variable}`}>
      <head>
        {/* If a stylesheet from an older deploy is gone (very old cached page), reload once to get the current one. */}
        <script dangerouslySetInnerHTML={{ __html: RELOAD_ON_CSS_ERROR }} />
      </head>
      <body className="font-sans antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-card focus:px-4 focus:py-2">
          Skip to content
        </a>
        <LiveNow windows={live.map((w) => ({ ...w, title: t(w.title, locale) }))} label={dict.events.liveNow} watch={dict.cta.watch}>
          <AnnouncementBar promo={strip} locale={locale} />
        </LiveNow>
        <Header locale={locale} />
        <main id="main">{children}</main>
        <Footer locale={locale} />
        <MobileBar locale={locale} />
        <JsonLd
          data={[
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: t(p.name, locale),
              url: abs(localePath(locale)),
              inLanguage: locale === "hi" ? "hi-IN" : "en-IN",
            },
            {
              "@context": "https://schema.org",
              "@type": "Person",
              "@id": `${SITE_URL}/#person`,
              name: t(p.name, "en"),
              alternateName: [t(p.name, "hi"), t(p.name, "en"), ...nameVariants],
              description: t(p.shortBio, locale),
              url: SITE_URL,
              jobTitle: "Katha Vyas",
              image: `${SITE_URL}/opengraph-image`,
              knowsAbout: ["Shrimad Bhagwat Katha", "Shri Ram Katha", "Ramcharitmanas", "Valmiki Ramayana", "Bhagavad Gita", "Shiv Mahapuran", "Gau seva", "Bharat Gatha", "Indian freedom fighters"],
              disambiguatingDescription: "Bal Vyas Manas Ji Maharaj (birth name Manas Tiwari), official YouTube channel @balvyasmanasji. Not the same person as Acharya Shri Manas Ji Maharaj of the YouTube channel SHRI MANAS JI MAHARAJ (@shrimanasjimaharaj102).",
              honorificPrefix: "Bal Vyas",
              award: [...titles.map((x) => `${x.en} (${x.hi})`), ...p.honours.map((h) => t(h, "en"))],
              sameAs: Object.values(p.social).filter(Boolean),
            },
          ]}
        />
      </body>
    </html>
  );
}
