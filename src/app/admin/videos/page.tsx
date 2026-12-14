import Link from "@/components/Link";
import { requireAdmin } from "@/lib/admin";
import { AdminTop, HiddenTag, HideButton, Saved, SetupNote } from "../ui";
import { VIDEO_KINDS, adminVideos } from "../media-data";
import { adminT } from "../lang";

const ytId = (u: string) => u.match(/(?:youtu\.be\/|[?&]v=|\/(?:shorts|live)\/)([\w-]{11})/)?.[1];

export default async function VideosAdmin({ searchParams }: { searchParams: Promise<{ ok?: string }> }) {
  const t = await adminT();
  await requireAdmin();
  const { ok } = await searchParams;
  const list = await adminVideos();
  return (
    <main className="mx-auto max-w-2xl px-4 pb-16">
      <AdminTop title={t("▶️ वीडियो")} />
      <Saved show={ok === "1"} />
      <SetupNote />
      <Link href="/admin/videos/new" className="mt-5 block rounded-xl bg-brand px-5 py-4 text-center text-lg font-semibold text-brand-ink shadow-sm">{t("➕ YouTube वीडियो जोड़ें")}</Link>
      {list === null ? <p className="mt-8 text-center text-ink-soft">{t("वीडियो अभी लोड नहीं हो पाए।")}</p>
        : list.length === 0 ? <p className="mt-8 text-center text-ink-soft">{t("अभी कोई वीडियो नहीं जुड़ा है।")}</p>
        : (
          <ul className="mt-5 space-y-3">
            {list.map((v) => {
              const id = ytId(v.youtubeUrl);
              return (
                <li key={v._id} className={`flex gap-3 rounded-xl border border-line bg-card p-3 shadow-sm ${v.hidden ? "opacity-60" : ""}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- YouTube thumbnail, admin only */}
                  {id && <img src={`https://i.ytimg.com/vi/${id}/mqdefault.jpg`} alt="" loading="lazy" className="h-20 w-32 shrink-0 rounded-md object-cover" />}
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 font-semibold text-accent">{v.titleHi}</p>
                    <p className="mt-1 flex flex-wrap gap-1.5 text-xs font-semibold">
                      {v.kind && <span className="rounded-sm bg-paper px-1.5 py-0.5">{t(VIDEO_KINDS.find((k) => k.value === v.kind)?.label ?? "")}</span>}
                      <HiddenTag hidden={v.hidden} />
                    </p>
                    <div className="mt-2 flex gap-2">
                      <Link href={`/admin/videos/${encodeURIComponent(v._id)}`} className="rounded-lg border border-accent px-4 py-2 font-semibold text-accent">{t("✏️ बदलें")}</Link>
                      <HideButton id={v._id} type="video" hidden={v.hidden} />
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
    </main>
  );
}
