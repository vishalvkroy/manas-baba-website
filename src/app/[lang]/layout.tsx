import type { Metadata, Viewport } from "next";
import { Mukta, Tiro_Devanagari_Hindi } from "next/font/google";
import { locales, localePath, t } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { getLocale } from "@/i18n/server";
import { getLiveEvent, getProfile, getPromos } from "@/lib/content";
import { abs } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AnnouncementBar, LiveBar } from "@/components/Promo";
import { MobileBar } from "@/components/MobileBar";
import { JsonLd } from "@/components/JsonLd";
import { ThemeToggle } from "@/components/ThemeToggle";
import "../globals.css";

// Subset fonts: only Devanagari + Latin glyphs, self-hosted by Next, swap to avoid invisible text.
const body = Mukta({ subsets: ["devanagari", "latin"], weight: ["400", "600"], variable: "--font-body", display: "swap" });
const display = Tiro_Devanagari_Hindi({ subsets: ["devanagari", "latin"], weight: "400", variable: "--font-display", display: "swap", preload: false });

export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export const viewport: Viewport = { themeColor: "#c2410c", width: "device-width", initialScale: 1 };

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: dict.siteName, template: `%s | ${dict.siteShort}` },
    applicationName: dict.siteName,
    formatDetection: { telephone: false },
    robots: process.env.NEXT_PUBLIC_NOINDEX ? { index: false, follow: false } : undefined,
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const locale = await getLocale();
  const [p, [strip], live] = await Promise.all([getProfile(), getPromos("strip"), getLiveEvent()]);
  return (
    <html lang={locale === "hi" ? "hi-IN" : "en-IN"} className={`${body.variable} ${display.variable}`}>
      <body className="font-sans antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-card focus:px-4 focus:py-2">
          Skip to content
        </a>
        {live ? <LiveBar e={live} locale={locale} /> : <AnnouncementBar promo={strip} locale={locale} />}
        <Header locale={locale} />
        <main id="main">{children}</main>
        <Footer locale={locale} />
        <MobileBar locale={locale} />
        {process.env.NEXT_PUBLIC_DESIGN_PREVIEW !== "off" && <ThemeToggle />}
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
              alternateName: t(p.name, "hi"),
              description: t(p.shortBio, locale),
              url: SITE_URL,
              jobTitle: "Katha Vyas",
              sameAs: Object.values(p.social).filter(Boolean),
            },
          ]}
        />
      </body>
    </html>
  );
}
