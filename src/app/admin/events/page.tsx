import Link from "@/components/Link";
import { kathas, states } from "@/content/data";
import { requireAdmin, todayIST } from "@/lib/admin";
import { AdminTop, Saved, SetupNote } from "../ui";
import { adminEvents, type AdminEvent } from "./data";
import { setEventHidden } from "./actions";
import { adminT } from "../lang";
import type { T } from "../i18n";

const hiDate = (d: string, loc = "hi-IN") => new Date(`${d}T00:00:00+05:30`).toLocaleDateString(loc, { day: "numeric", month: "long", timeZone: "Asia/Kolkata" });
const kathaName = (s: string, t: T) => t.pick(kathas.find((k) => k.slug === s)?.name ?? { hi: s });
const stateName = (s: string, t: T) => t.pick(states.find((x) => x.slug === s)?.name ?? { hi: s });

export default async function EventsAdmin({ searchParams }: { searchParams: Promise<{ ok?: string }> }) {
  const t = await adminT();
  await requireAdmin();
  const { ok } = await searchParams;
  const list = await adminEvents();
  const today = todayIST();
  const upcoming = list?.filter((e) => e.end >= today).reverse() ?? [];
  const past = list?.filter((e) => e.end < today) ?? [];
  return (
    <main className="mx-auto max-w-2xl px-4 pb-16">
      <AdminTop title={t("📅 कार्यक्रम")} />
      <Saved show={ok === "1"} />
      <SetupNote />
      <Link href="/admin/events/new" className="mt-5 block rounded-xl bg-brand px-5 py-4 text-center text-lg font-semibold text-brand-ink shadow-sm">{t("➕ नया कार्यक्रम जोड़ें")}</Link>
      {list === null ? (
        <p className="mt-8 text-center text-ink-soft">{t("कार्यक्रम अभी लोड नहीं हो पाए।")}</p>
      ) : (
        <>
          <h2 className="mt-8 text-lg font-semibold">{t("आने वाले कार्यक्रम (")}{upcoming.length})</h2>
          {upcoming.length ? <ul className="mt-3 space-y-3">{upcoming.map((e) => <Row key={e._id} e={e} />)}</ul> : <p className="mt-2 text-ink-soft">{t("अभी कोई आने वाला कार्यक्रम नहीं है।")}</p>}
          {past.length > 0 && (
            <details className="mt-8">
              <summary className="cursor-pointer text-lg font-semibold">{t("पिछले कार्यक्रम (")}{past.length})</summary>
              <ul className="mt-3 space-y-3">{past.map((e) => <Row key={e._id} e={e} />)}</ul>
            </details>
          )}
        </>
      )}
    </main>
  );
}

async function Row({ e }: { e: AdminEvent }) {
  const t = await adminT();
  return (
    <li className={`flex gap-3 rounded-xl border border-line bg-card p-3 shadow-sm ${e.hidden ? "opacity-60" : ""}`}>
      {e.posterUrl
        // eslint-disable-next-line @next/next/no-img-element -- small admin thumbnail straight from Sanity's CDN
        ? <img src={`${e.posterUrl}?w=160&h=200&fit=crop&auto=format`} alt="" width={64} height={80} className="h-20 w-16 shrink-0 rounded-md object-cover" />
        : <span aria-hidden className="flex h-20 w-16 shrink-0 items-center justify-center rounded-md bg-paper text-2xl">🪔</span>}
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-accent">{e.titleHi}</p>
        <p className="text-sm text-ink-soft">{hiDate(e.start, t.locale)} – {hiDate(e.end, t.locale)} • {e.cityHi}, {stateName(e.state, t)}</p>
        <p className="mt-1 flex flex-wrap gap-1.5 text-xs font-semibold">
          <span className="rounded-sm bg-paper px-1.5 py-0.5">{kathaName(e.katha, t)}</span>
          {e.hidden && <span className="rounded-sm bg-ink/70 px-1.5 py-0.5 text-paper">{t("छुपा हुआ")}</span>}
          {e.featured && !e.hidden && <span className="rounded-sm bg-gold/25 px-1.5 py-0.5 text-gold-ink">{t("होम पेज पर")}</span>}
          {e.liveUrl && <span className="rounded-sm bg-red-100 px-1.5 py-0.5 text-red-800">{t("लाइव लिंक")}</span>}
        </p>
        <div className="mt-2 flex gap-2">
          <Link href={`/admin/events/${encodeURIComponent(e._id)}`} className="rounded-lg border border-accent px-4 py-2 font-semibold text-accent">{t("✏️ बदलें")}</Link>
          <form action={setEventHidden}>
            <input type="hidden" name="id" value={e._id} />
            <input type="hidden" name="hidden" value={e.hidden ? "0" : "1"} />
            <button className="rounded-lg border border-line px-4 py-2 font-semibold">{e.hidden ? t("👁 दिखाएँ") : t("🙈 छुपाएँ")}</button>
          </form>
        </div>
      </div>
    </li>
  );
}
