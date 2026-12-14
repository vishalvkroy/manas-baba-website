import { db, requireAdmin } from "@/lib/admin";
import { AdminTop, Saved } from "../ui";
import { undoChange } from "./actions";
import { adminT } from "../lang";

const KIND: Record<string, string> = { event: "📅 कार्यक्रम", promo: "📢 बैनर", settings: "🔴 लाइव पट्टी", message: "🎙️ संदेश", video: "▶️ वीडियो", photo: "🖼️ फ़ोटो" };
const when = (iso: string, loc = "hi-IN") => new Date(iso).toLocaleString(loc, { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });

type Row = { id: string; at: string; who: string | null; action: string; doc_type: string | null; doc_id: string | null; title: string | null };

/** The last 80 changes made in the panel, newest first, each with an undo button. */
export default async function History({ searchParams }: { searchParams: Promise<{ ok?: string }> }) {
  const t = await adminT();
  await requireAdmin();
  const { ok } = await searchParams;
  const rows = (await db()`SELECT id::text, to_char(at AT TIME ZONE 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS"Z"') AS at, who, action, doc_type, doc_id, title
                           FROM admin_log ORDER BY at DESC LIMIT 80`.catch(() => null)) as Row[] | null;
  return (
    <main className="mx-auto max-w-2xl px-4 pb-16">
      <AdminTop title={t("🕘 बदलावों की सूची")} />
      <Saved show={ok === "1"} />
      <p className="mt-4 text-ink-soft">{t("गलती से कुछ बदल गया हो तो \"↩ वापस करें\" दबाएँ: वह चीज़ पहले जैसी हो जाएगी। नई जोड़ी गई चीज़ वापस करने पर वेबसाइट से छुप जाती है, मिटती नहीं।")}</p>
      {rows === null ? <p className="mt-8 text-center text-ink-soft">{t("सूची अभी लोड नहीं हो पाई।")}</p>
        : rows.length === 0 ? <p className="mt-8 text-center text-ink-soft">{t("अभी कोई बदलाव नहीं हुआ है।")}</p>
        : (
          <ul className="mt-5 space-y-3">
            {rows.map((r) => (
              <li key={r.id} className="rounded-xl border border-line bg-card p-4 shadow-sm">
                <p className="text-sm text-ink-soft">{when(r.at, t.locale)} · {r.who ?? "?"}</p>
                <p className="mt-1 font-semibold text-accent">{t(r.action)}</p>
                <p className="mt-0.5">{t(KIND[r.doc_type ?? ""] ?? "")} {r.title && <>· {r.title}</>}</p>
                {r.doc_id && (
                  <form action={undoChange} className="mt-3">
                    <input type="hidden" name="log" value={r.id} />
                    <button className="rounded-lg border border-line px-4 py-2 font-semibold">{t("↩ वापस करें")}</button>
                  </form>
                )}
              </li>
            ))}
          </ul>
        )}
    </main>
  );
}
