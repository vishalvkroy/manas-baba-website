import Link from "@/components/Link";
import { nowMs, requireAdmin } from "@/lib/admin";
import { AdminTop, Saved, SetupNote } from "../ui";
import { PLACES, adminBanners, type AdminBanner } from "./data";
import { setBannerActive } from "./actions";

const day = (iso?: string) => (iso ? new Date(iso).toLocaleDateString("hi-IN", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" }) : "");

export default async function BannersAdmin({ searchParams }: { searchParams: Promise<{ ok?: string }> }) {
  await requireAdmin();
  const { ok } = await searchParams;
  const list = await adminBanners();
  return (
    <main className="mx-auto max-w-2xl px-4 pb-16">
      <AdminTop title="📢 सूचना / बैनर" />
      <Saved show={ok === "1"} />
      <SetupNote />
      <Link href="/admin/banners/new" className="mt-5 block rounded-xl bg-brand px-5 py-4 text-center text-lg font-semibold text-brand-ink shadow-sm">➕ नया बैनर</Link>
      {list === null ? <p className="mt-8 text-center text-ink-soft">बैनर अभी लोड नहीं हो पाए।</p>
        : list.length === 0 ? <p className="mt-8 text-center text-ink-soft">अभी कोई बैनर नहीं है।</p>
        : <ul className="mt-5 space-y-3">{list.map((b) => <Row key={b._id} b={b} now={nowMs()} />)}</ul>}
    </main>
  );
}

function Row({ b, now }: { b: AdminBanner; now: number }) {
  const ended = b.showUntil && Date.parse(b.showUntil) < now;
  const on = b.active !== false && !ended;
  return (
    <li className={`rounded-xl border border-line bg-card p-4 shadow-sm ${on ? "" : "opacity-60"}`}>
      <p className="font-semibold text-accent">{b.titleHi}</p>
      <p className="mt-1 flex flex-wrap gap-1.5 text-xs font-semibold">
        <span className={`rounded-sm px-1.5 py-0.5 ${on ? "bg-forest/15 text-forest" : "bg-ink/70 text-paper"}`}>{on ? "चालू" : ended ? "समय खत्म" : "बंद"}</span>
        {b.placement?.map((p) => <span key={p} className="rounded-sm bg-paper px-1.5 py-0.5">{PLACES.find((x) => x.value === p)?.label ?? p}</span>)}
        {(b.showFrom || b.showUntil) && <span className="rounded-sm bg-paper px-1.5 py-0.5">{day(b.showFrom) || "अभी"} – {day(b.showUntil) || "आगे"}</span>}
      </p>
      <div className="mt-3 flex gap-2">
        <Link href={`/admin/banners/${encodeURIComponent(b._id)}`} className="rounded-lg border border-accent px-4 py-2 font-semibold text-accent">✏️ बदलें</Link>
        <form action={setBannerActive}>
          <input type="hidden" name="id" value={b._id} />
          <input type="hidden" name="active" value={b.active !== false ? "0" : "1"} />
          <button className="rounded-lg border border-line px-4 py-2 font-semibold">{b.active !== false ? "⏸ बंद करें" : "▶ चालू करें"}</button>
        </form>
      </div>
    </li>
  );
}
