import Link from "@/components/Link";
import { cmsConfigured } from "@/lib/cms";
import { publishConfigured, publishState } from "@/lib/publish";
import { setMediaHidden } from "./media-actions";
import { LangToggle } from "./LangProvider";
import { adminT } from "./lang";

const CHIP = {
  busy: ["bg-gold/20 text-gold-ink", "⏳ वेबसाइट अपडेट हो रही है (लगभग 5 मिनट)"],
  done: ["bg-forest/15 text-forest", "✓ वेबसाइट अप-टू-डेट है"],
  failed: ["bg-red-100 text-red-800", "⚠ पिछला अपडेट नहीं हो पाया, फिर से सहेजें"],
  unknown: ["", ""],
} as const;

/** Sticky page header: back arrow, title, and whether the last change is on the website yet. */
export async function AdminTop({ title, back = "/admin" }: { title: string; back?: string | null }) {
  const t = await adminT();
  const state = await publishState();
  const [tone, text] = CHIP[state];
  return (
    <header className="sticky top-0 z-10 -mx-4 border-b border-line bg-paper/95 px-4 py-3 backdrop-blur">
      <div className="flex items-center gap-3">
        {back && <Link href={back} aria-label={t("वापस")} className="-ml-2 rounded-full px-3 py-1 text-2xl leading-none text-ink-soft hover:bg-card">←</Link>}
        <h1 className="flex-1 text-xl font-semibold text-accent">{title}</h1>
        <LangToggle />
      </div>
      {text && <p className={`mt-2 rounded-md px-3 py-1.5 text-sm font-semibold ${tone}`}>{t(text)}</p>}
    </header>
  );
}

/** Green confirmation after a save, from ?ok=1 on the page URL. */
export async function Saved({ show }: { show: boolean }) {
  const t = await adminT();
  if (!show) return null;
  return (
    <p role="status" className="mt-4 rounded-lg border border-forest/30 bg-forest/10 p-4 text-lg font-semibold text-forest">
      {t("✓ हो गया!")} {publishConfigured() ? t("बदलाव लगभग 5 मिनट में वेबसाइट पर दिखेगा।") : t("सहेज लिया गया।")}
    </p>
  );
}

/** Shown until the two Worker secrets the panel needs are added. */
export async function SetupNote() {
  const t = await adminT();
  if (cmsConfigured() && publishConfigured()) return null;
  return (
    <div className="mt-4 rounded-lg border border-gold/40 bg-gold/10 p-4 text-sm">
      <p className="font-semibold text-gold-ink">{t("सेटअप बाकी है")}</p>
      <ul className="mt-1 list-disc pl-5 text-ink-soft">
        {!cmsConfigured() && <li>{t("Sanity की चाबी नहीं है: अभी बदलाव सहेजे नहीं जा सकते।")}</li>}
        {!publishConfigured() && <li>{t("GH_DEPLOY_TOKEN नहीं है: बदलाव सहेजे जाएँगे, पर वेबसाइट पर अगली तैनाती के बाद दिखेंगे।")}</li>}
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
