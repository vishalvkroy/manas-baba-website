import Link from "@/components/Link";
import { cmsConfigured } from "@/lib/cms";
import { setMediaHidden } from "./media-actions";
import { LangToggle } from "./LangProvider";
import { adminT } from "./lang";

/** Sticky page header: back arrow, title and language switch. */
export async function AdminTop({ title, back = "/admin" }: { title: string; back?: string | null }) {
  const t = await adminT();
  return (
    <header className="sticky top-0 z-10 -mx-4 border-b border-line bg-paper/95 px-4 py-3 backdrop-blur">
      <div className="flex items-center gap-3">
        {back && <Link href={back} aria-label={t("वापस")} className="-ml-2 rounded-full px-3 py-1 text-2xl leading-none text-ink-soft hover:bg-card">←</Link>}
        <h1 className="flex-1 text-xl font-semibold text-accent">{title}</h1>
        <LangToggle />
      </div>
    </header>
  );
}

/** Green confirmation after a save, from ?ok=1 on the page URL. */
export async function Saved({ show }: { show: boolean }) {
  const t = await adminT();
  if (!show) return null;
  return (
    <p role="status" className="mt-4 rounded-lg border border-forest/30 bg-forest/10 p-4 text-lg font-semibold text-forest">
      {t("✓ हो गया!")} {t("बदलाव अब वेबसाइट पर दिख रहा है।")}
    </p>
  );
}

/** Shown until the Sanity token the panel needs is added. */
export async function SetupNote() {
  const t = await adminT();
  if (cmsConfigured()) return null;
  return (
    <div className="mt-4 rounded-lg border border-gold/40 bg-gold/10 p-4 text-sm">
      <p className="font-semibold text-gold-ink">{t("सेटअप बाकी है")}</p>
      <ul className="mt-1 list-disc pl-5 text-ink-soft">
        {!cmsConfigured() && <li>{t("Sanity की चाबी नहीं है: अभी बदलाव सहेजे नहीं जा सकते।")}</li>}
      </ul>
    </div>
  );
}

export { input, label, hint, bigButton } from "./fields";

/** "Hide / show on website" button for messages, videos and photos. */
export async function HideButton({ id, type, hidden }: { id: string; type: "message" | "video" | "photo"; hidden?: boolean }) {
  const t = await adminT();
  return (
    <form action={setMediaHidden}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="type" value={type} />
      <input type="hidden" name="hidden" value={hidden ? "0" : "1"} />
      <button className="rounded-lg border border-line px-4 py-2 font-semibold">{hidden ? t("👁 दिखाएँ") : t("🙈 छुपाएँ")}</button>
    </form>
  );
}

export async function HiddenTag({ hidden }: { hidden?: boolean }) {
  const t = await adminT();
  return hidden ? <span className="rounded-sm bg-ink/70 px-1.5 py-0.5 text-xs font-semibold text-paper">{t("छुपा हुआ")}</span> : null;
}
