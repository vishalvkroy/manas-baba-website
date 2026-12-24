import Image from "next/image";
import Link from "@/components/Link";
import { localePath, t, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { getProfile } from "@/lib/content";
import { prettyPhone } from "@/lib/format";
import logo from "@/assets/logo.jpg";
import { navItems } from "./Header";

export async function Footer({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const p = await getProfile();
  return (
    <footer className="relative isolate overflow-hidden pb-24 text-paper md:pb-0">
      <div className="section-dark absolute inset-0 -z-20 border-t-2 border-gold/50" aria-hidden />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-3">
        <div>
          <Image src={logo} alt="" width={96} height={96} className="h-24 w-24 rounded-2xl ring-1 ring-gold/50 shadow-xl" />
          <p className="mt-3 font-display text-3xl">{dict.siteName}</p>
          <p className="mt-2 opacity-85">{dict.tagline}</p>
          <p className="mt-4 font-display text-xl text-gold">{dict.greeting}!</p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-2">
            {navItems.map(([key, path]) => (
              <li key={key}><Link href={localePath(locale, path)} className="opacity-90 hover:underline">{dict.nav[key]}</Link></li>
            ))}
            <li><Link href={localePath(locale, "/teachings")} className="opacity-90 hover:underline">{locale === "hi" ? "शिक्षाएँ" : "Teachings"}</Link></li>
            <li><Link href={localePath(locale, "/katha-aayojan")} className="opacity-90 hover:underline">{locale === "hi" ? "कथा आयोजन" : "Book a katha"}</Link></li>
            <li><Link href={localePath(locale, "/guide")} className="opacity-90 hover:underline">{locale === "hi" ? "आयोजन मार्गदर्शिका" : "Organiser's guide"}</Link></li>
            <li><Link href={localePath(locale, "/guide/manas-ji-maharaj-kaun-hain")} className="opacity-90 hover:underline">{locale === "hi" ? "कौन से मानस जी महाराज?" : "Which Manas Ji Maharaj?"}</Link></li>
            <li><Link href={localePath(locale, "/guide/bharat-gatha-swatantrata-senani")} className="opacity-90 hover:underline">{locale === "hi" ? "भारत गाथा" : "Bharat Gatha"}</Link></li>
            <li><Link href="/en/katha-abroad" hrefLang="en" className="opacity-90 hover:underline">{locale === "hi" ? "विदेश में कथा (English)" : "Katha abroad"}</Link></li>
            <li><Link href="/en/blog" hrefLang="en" className="opacity-90 hover:underline">{locale === "hi" ? "लेख (English)" : "Articles"}</Link></li>
          </ul>
        </nav>
        <address className="not-italic opacity-90">
          <p>{t(p.address, locale)}</p>
          <p className="mt-2"><a href={`tel:${p.phone}`} className="hover:underline">{prettyPhone(p.phone)}</a></p>
          {p.email && <p><a href={`mailto:${p.email}`} className="hover:underline">{p.email}</a></p>}
          <p className="mt-4"><a href="https://manasbhakti.com" rel="noopener" className="underline">{dict.footer.channel}</a></p>
        </address>
      </div>
      <div className="border-t border-white/15 px-4 py-4 text-center text-sm opacity-80">
        <p>© {dict.siteName}. {dict.footer.rights}.</p>
        <p className="mt-1">{dict.footer.credit} <a href="https://astrastudio.in" rel="noopener" className="font-semibold underline underline-offset-2 hover:text-gold">Astra Studio</a></p>
        {/* For the office: opens the admin panel (login required). nofollow keeps crawlers off it. */}
        <p className="mt-3"><Link href="/admin" rel="nofollow" className="inline-block rounded-full border border-white/30 px-3 py-1 text-xs hover:border-gold hover:text-gold">🔒 {locale === "hi" ? "कार्यालय लॉगिन" : "Office login"}</Link></p>
      </div>
    </footer>
  );
}
