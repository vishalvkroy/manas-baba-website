import Image from "next/image";
import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { LangSwitch } from "./LangSwitch";
import logo from "@/assets/logo.jpg";

export const navItems = [
  ["about", "/about"],
  ["katha", "/katha"],
  ["events", "/events"],
  ["gau", "/gau-abhiyan"],
  ["seva", "/seva"],
  ["media", "/media"],
  ["contact", "/contact"],
] as const;

/** Server-rendered header. The mobile menu is a native <details>, so it needs no JavaScript. */
export function Header({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const other = locale === "hi" ? "en" : "hi";
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur supports-[backdrop-filter]:bg-paper/75">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-2.5">
        <Link href={localePath(locale)} className="flex min-w-0 items-center gap-2 text-accent">
          <Image src={logo} alt="" width={44} height={44} priority className="h-10 w-10 shrink-0 rounded-xl shadow-sm ring-1 ring-gold/40 sm:h-11 sm:w-11" />
          <span className="truncate font-display text-lg leading-tight sm:text-xl"><span className="sm:hidden">{dict.siteShort}</span><span className="hidden sm:inline">{dict.siteName}</span></span>
        </Link>
        <nav aria-label="Main" className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map(([key, path]) => (
              <li key={key}>
                <Link href={localePath(locale, path)} className="rounded-full px-3 py-2 font-medium hover:bg-paper-2 hover:text-brand">
                  {dict.nav[key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-2 lg:ml-2">
          <LangSwitch to={other} label={dict.lang.label} text={dict.lang.switch} />
          <details className="group relative lg:hidden">
            <summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full border border-line [&::-webkit-details-marker]:hidden" aria-label="Menu">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M4 7h16M4 12h16M4 17h16" className="group-open:hidden" />
                <path d="M6 6l12 12M18 6L6 18" className="hidden group-open:block" />
              </svg>
            </summary>
            <nav aria-label="Mobile" className="absolute right-0 top-13 w-64 rounded-2xl border border-line bg-card p-2 shadow-xl">
              <ul>
                {navItems.map(([key, path]) => (
                  <li key={key}>
                    <Link href={localePath(locale, path)} className="block rounded-xl px-4 py-3 text-lg hover:bg-paper-2">
                      {dict.nav[key]}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
