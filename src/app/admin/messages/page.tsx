import Link from "@/components/Link";
import { requireAdmin } from "@/lib/admin";
import { AdminTop, HiddenTag, HideButton, Saved, SetupNote } from "../ui";
import { adminMessages } from "../media-data";
import { adminT } from "../lang";

const day = (iso: string, loc = "hi-IN") => new Date(iso).toLocaleDateString(loc, { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });

export default async function MessagesAdmin({ searchParams }: { searchParams: Promise<{ ok?: string }> }) {
  const t = await adminT();
  await requireAdmin();
  const { ok } = await searchParams;
  const list = await adminMessages();
  const home = list?.find((m) => !m.hidden && m.pinHome !== false);
  return (
    <main className="mx-auto max-w-2xl px-4 pb-16">
      <AdminTop title={t("🎙️ संदेश")} />
      <Saved show={ok === "1"} />
      <SetupNote />
      <Link href="/admin/messages/new" className="mt-5 block rounded-xl bg-brand px-5 py-4 text-center text-lg font-semibold text-brand-ink shadow-sm">{t("➕ नया संदेश")}</Link>
      {list === null ? <p className="mt-8 text-center text-ink-soft">{t("संदेश अभी लोड नहीं हो पाए।")}</p>
        : list.length === 0 ? <p className="mt-8 text-center text-ink-soft">{t("अभी कोई संदेश नहीं है।")}</p>
        : (
          <ul className="mt-5 space-y-3">
            {list.map((m) => (
              <li key={m._id} className={`rounded-xl border border-line bg-card p-4 shadow-sm ${m.hidden ? "opacity-60" : ""}`}>
                <p className="font-semibold text-accent">{m.titleHi}</p>
                <p className="mt-1 flex flex-wrap gap-1.5 text-xs font-semibold">
                  <span className="rounded-sm bg-paper px-1.5 py-0.5">{day(m.date, t.locale)}</span>
                  <span className="rounded-sm bg-paper px-1.5 py-0.5">{m.videoId ? t("🎥 वीडियो") : m.youtubeUrl ? "▶ YouTube" : t("📝 शब्द")}</span>
                  {m === home && <span className="rounded-sm bg-forest/15 px-1.5 py-0.5 text-forest">{t("होम पेज पर")}</span>}
                  <HiddenTag hidden={m.hidden} />
                </p>
                <div className="mt-3 flex gap-2">
                  <Link href={`/admin/messages/${encodeURIComponent(m._id)}`} className="rounded-lg border border-accent px-4 py-2 font-semibold text-accent">{t("✏️ बदलें")}</Link>
                  <HideButton id={m._id} type="message" hidden={m.hidden} />
                </div>
              </li>
            ))}
          </ul>
        )}
    </main>
  );
}
