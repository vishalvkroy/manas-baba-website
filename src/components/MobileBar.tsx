import Link from "@/components/Link";
import { localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { getProfile } from "@/lib/content";

/** Sticky bottom bar on phones: the three actions devotees and organisers need most. */
export async function MobileBar({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const p = await getProfile();
  const cell = "flex flex-1 flex-col items-center justify-center gap-0.5 py-2 text-xs font-semibold";
  return (
    <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-30 flex border-t border-line bg-card pb-[env(safe-area-inset-bottom)] md:hidden">
      <a href={`tel:${p.phone}`} className={cell}>
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>
        {dict.cta.call}
      </a>
      <a href={`https://wa.me/${p.whatsapp}`} rel="noopener" className={cell}>
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M3 21l1.7-5A9 9 0 1 1 8 19.3L3 21Z" /></svg>
        {dict.cta.whatsapp}
      </a>
      <Link href={localePath(locale, "/katha-aayojan#book")} className={`${cell} bg-brand text-brand-ink`}>
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 11h18" /></svg>
        {dict.cta.book}
      </Link>
    </nav>
  );
}
