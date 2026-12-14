import { requireAdmin } from "@/lib/admin";
import { AdminTop, HiddenTag, HideButton, Saved, SetupNote } from "../ui";
import { EventSelect, input } from "../fields";
import { PHOTO_KINDS, adminPhotos, pickEvents } from "../media-data";
import { savePhoto } from "../media-actions";
import { PhotoUploader } from "./PhotoUploader";
import { adminT } from "../lang";

export default async function PhotosAdmin({ searchParams }: { searchParams: Promise<{ ok?: string }> }) {
  const t = await adminT();
  await requireAdmin();
  const { ok } = await searchParams;
  const [list, events] = await Promise.all([adminPhotos(), pickEvents()]);
  return (
    <main className="mx-auto max-w-2xl px-4 pb-16">
      <AdminTop title={t("🖼️ फ़ोटो")} />
      <Saved show={ok === "1"} />
      <SetupNote />
      <PhotoUploader events={events} kinds={PHOTO_KINDS} />
      {list === null ? <p className="mt-8 text-center text-ink-soft">{t("फ़ोटो अभी लोड नहीं हो पाईं।")}</p>
        : list.length === 0 ? <p className="mt-8 text-center text-ink-soft">{t("अभी कोई फ़ोटो नहीं है।")}</p>
        : (
          <>
            <h2 className="mt-8 text-lg font-semibold">{t("सब फ़ोटो (")}{list.length})</h2>
            <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {list.map((p) => (
                <li key={p._id} className={`overflow-hidden rounded-xl border border-line bg-card shadow-sm ${p.hidden ? "opacity-60" : ""}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- Sanity thumbnail, admin only */}
                  {p.url && <img src={`${p.url}?w=400&h=300&fit=crop&auto=format`} alt={p.altHi} loading="lazy" className="aspect-4/3 w-full object-cover" />}
                  <div className="space-y-2 p-2">
                    <p className="line-clamp-2 text-sm">{p.altHi} <HiddenTag hidden={p.hidden} /></p>
                    <HideButton id={p._id} type="photo" hidden={p.hidden} />
                    <details>
                      <summary className="cursor-pointer text-sm font-semibold text-accent">{t("✏️ बदलें")}</summary>
                      <form action={savePhoto} className="mt-2 space-y-2">
                        <input type="hidden" name="id" value={p._id} />
                        <input name="altHi" defaultValue={p.altHi} maxLength={150} aria-label={t("फ़ोटो के बारे में")} className={input} />
                        <EventSelect events={events} value={p.eventId} t={t} />
                        <button className="w-full rounded-lg bg-brand px-3 py-2 font-semibold text-brand-ink">{t("✓ सहेजें")}</button>
                      </form>
                    </details>
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
    </main>
  );
}
