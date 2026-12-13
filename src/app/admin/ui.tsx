import Link from "@/components/Link";
import { cmsConfigured } from "@/lib/cms";
import { publishConfigured, publishState } from "@/lib/publish";

const CHIP = {
  busy: ["bg-gold/20 text-gold-ink", "⏳ वेबसाइट अपडेट हो रही है (लगभग 5 मिनट)"],
  done: ["bg-forest/15 text-forest", "✓ वेबसाइट अप-टू-डेट है"],
  failed: ["bg-red-100 text-red-800", "⚠ पिछला अपडेट नहीं हो पाया, फिर से सहेजें"],
  unknown: ["", ""],
} as const;

/** Sticky page header: back arrow, title, and whether the last change is on the website yet. */
export async function AdminTop({ title, back = "/admin" }: { title: string; back?: string | null }) {
  const state = await publishState();
  const [tone, text] = CHIP[state];
  return (
    <header className="sticky top-0 z-10 -mx-4 border-b border-line bg-paper/95 px-4 py-3 backdrop-blur">
      <div className="flex items-center gap-3">
        {back && <Link href={back} aria-label="वापस" className="-ml-2 rounded-full px-3 py-1 text-2xl leading-none text-ink-soft hover:bg-card">←</Link>}
        <h1 className="text-xl font-semibold text-accent">{title}</h1>
      </div>
      {text && <p className={`mt-2 rounded-md px-3 py-1.5 text-sm font-semibold ${tone}`}>{text}</p>}
    </header>
  );
}

/** Green confirmation after a save, from ?ok=1 on the page URL. */
export function Saved({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <p role="status" className="mt-4 rounded-lg border border-forest/30 bg-forest/10 p-4 text-lg font-semibold text-forest">
      ✓ हो गया! {publishConfigured() ? "बदलाव लगभग 5 मिनट में वेबसाइट पर दिखेगा।" : "सहेज लिया गया।"}
    </p>
  );
}

/** Shown until the two Worker secrets the panel needs are added. */
export function SetupNote() {
  if (cmsConfigured() && publishConfigured()) return null;
  return (
    <div className="mt-4 rounded-lg border border-gold/40 bg-gold/10 p-4 text-sm">
      <p className="font-semibold text-gold-ink">सेटअप बाकी है</p>
      <ul className="mt-1 list-disc pl-5 text-ink-soft">
        {!cmsConfigured() && <li>SANITY_EDITOR_TOKEN नहीं है: अभी बदलाव सहेजे नहीं जा सकते।</li>}
        {!publishConfigured() && <li>GH_DEPLOY_TOKEN नहीं है: बदलाव सहेजे जाएँगे, पर वेबसाइट पर अगली तैनाती के बाद दिखेंगे।</li>}
      </ul>
    </div>
  );
}

export const input = "mt-1 w-full rounded-lg border border-line bg-card px-3 py-3 text-lg outline-none focus:border-brand focus:ring-2 focus:ring-brand/30";
export const label = "block text-base font-semibold";
export const hint = "mt-1 block text-sm font-normal text-ink-soft";
export const bigButton = "w-full rounded-xl bg-brand px-5 py-4 text-lg font-semibold text-brand-ink shadow-sm active:scale-[.99] disabled:opacity-60";
