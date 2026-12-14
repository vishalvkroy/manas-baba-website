import Link from "@/components/Link";
import { kathas, states } from "@/content/data";
import { STATUSES, listEnquiries, requireAdmin, statusLabel, todayIST, type Enquiry, type Filter, type Status } from "@/lib/admin";
import { logout, saveNote, setStatus } from "../actions";
import { countryOf, intlPhone } from "@/content/countries";
import { adminT } from "../lang";
import { LangToggle } from "../LangProvider";
import type { T } from "../i18n";

const kathaName = (s: string, t: T) => t.pick(kathas.find((k) => k.slug === s)?.name ?? { hi: s });
const stateName = (s: string | null, t: T) => (s ? t.pick(states.find((x) => x.slug === s)?.name ?? { hi: s }) : "");
const day = (d: string | null, loc = "hi-IN") => (d ? new Date(`${d.slice(0, 10)}T00:00:00+05:30`).toLocaleDateString(loc, { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" }) : "");
const when = (t: string, loc = "hi-IN") => new Date(t).toLocaleString(loc, { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });

const VIEWS: { key: Filter["view"]; label: string }[] = [
  { key: "new", label: statusLabel.new },
  { key: "today", label: "आज फ़ॉलो-अप" },
  { key: "contacted", label: statusLabel.contacted },
  { key: "confirmed", label: statusLabel.confirmed },
  { key: "declined", label: statusLabel.declined },
  { key: "all", label: "सभी" },
];
const tone: Record<Status, string> = {
  new: "bg-brand text-brand-ink", contacted: "bg-gold-ink text-white", confirmed: "bg-forest text-paper", declined: "bg-ink/60 text-paper",
};

export default async function AdminPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const t = await adminT();
  await requireAdmin();
  const sp = await searchParams;
  const view = (VIEWS.some((v) => v.key === sp.view) ? sp.view : "new") as Filter["view"];
  const filter: Filter = { view, q: sp.q?.trim().slice(0, 80) || undefined, katha: sp.katha || undefined, state: sp.state || undefined };
  let data: Awaited<ReturnType<typeof listEnquiries>>;
  try {
    data = await listEnquiries(filter);
  } catch (err) {
    console.error("[admin] list failed", err);
    return (
      <main className="mx-auto max-w-md px-4 py-16 text-center">
        <p className="font-semibold text-accent">{t("डेटाबेस से जुड़ नहीं पाए।")}</p>
        <p className="mt-2 text-ink-soft">{t("कुछ देर बाद पेज रीलोड करें।")}</p>
      </main>
    );
  }
  const { rows, count } = data;
  const qs = (v: string) => new URLSearchParams({ ...(filter.q && { q: filter.q }), ...(filter.katha && { katha: filter.katha }), ...(filter.state && { state: filter.state }), view: v }).toString();

  return (
    <main className="mx-auto max-w-5xl px-4 pb-16">
      <header className="sticky top-0 z-10 -mx-4 flex items-center justify-between gap-3 border-b border-line bg-paper/95 px-4 py-3 backdrop-blur">
        <h1 className="text-lg font-semibold text-accent"><Link href="/admin" className="mr-2 text-ink-soft" aria-label={t("मुख्य पेज")}>←</Link>{t("कथा बुकिंग अनुरोध")}</h1>
        <div className="flex items-center gap-2 text-sm">
          <a href={`/admin/export?${qs(view)}`} className="rounded-md border border-line px-3 py-1.5 font-semibold hover:border-brand">CSV</a>
          <LangToggle />
          <form action={logout}><button className="rounded-md px-3 py-1.5 text-ink-soft hover:text-ink">{t("लॉग आउट")}</button></form>
        </div>
      </header>

      <nav aria-label={t("स्थिति")} className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-1">
        {VIEWS.map((v) => (
          <Link key={v.key} href={`/admin/enquiries?${qs(v.key)}`} aria-current={v.key === view ? "page" : undefined}
            className={`shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-semibold ${v.key === view ? "border-accent bg-accent text-paper" : "border-line bg-card hover:border-accent"}`}>
            {t(v.label)} <span className="opacity-70">{count[v.key] ?? 0}</span>
          </Link>
        ))}
      </nav>

      <form className="mt-3 grid gap-2 sm:grid-cols-[1fr_auto_auto_auto]" role="search">
        <input type="hidden" name="view" value={view} />
        <input name="q" defaultValue={filter.q} placeholder={t("नाम, मोबाइल, शहर, संदर्भ…")} aria-label={t("खोजें")}
          className="rounded-md border border-line bg-card px-3 py-2 outline-none focus:border-brand" />
        <select name="katha" defaultValue={filter.katha ?? ""} aria-label={t("कथा")} className="rounded-md border border-line bg-card px-2 py-2">
          <option value="">{t("सभी कथाएँ")}</option>
          {kathas.map((k) => <option key={k.slug} value={k.slug}>{t.pick(k.name)}</option>)}
        </select>
        <select name="state" defaultValue={filter.state ?? ""} aria-label={t("राज्य")} className="rounded-md border border-line bg-card px-2 py-2">
          <option value="">{t("सभी राज्य")}</option>
          {states.map((s) => <option key={s.slug} value={s.slug}>{t.pick(s.name)}</option>)}
        </select>
        <button className="rounded-md bg-brand px-4 py-2 font-semibold text-brand-ink">{t("खोजें")}</button>
      </form>

      {rows.length === 0 ? (
        <p className="mt-10 text-center text-ink-soft">{t("इस सूची में अभी कोई अनुरोध नहीं है।")}</p>
      ) : (
        <ul className="mt-4 space-y-3">{rows.map((e) => <Card key={e.id} e={e} />)}</ul>
      )}
    </main>
  );
}

async function Card({ e }: { e: Enquiry }) {
  const t = await adminT();
  const overdue = e.follow_up && e.follow_up.slice(0, 10) <= todayIST() && (e.status === "new" || e.status === "contacted");
  const tel = intlPhone(e.phone);
  const wa = `https://wa.me/${tel.slice(1)}?text=${encodeURIComponent(`जय श्री राधे 🙏 ${e.name} जी, बाल व्यास मानस जी महाराज के कार्यालय से। आपके कथा अनुरोध ${e.ref} के संबंध में संपर्क कर रहे हैं।`)}`;
  const abroad = e.country !== "IN";
  const place = [e.venue, e.city, stateName(e.state, t), abroad && `🌍 ${t.pick(countryOf(e.country)?.name ?? { hi: e.country })}`].filter(Boolean).join(", ");
  return (
    <li className="rounded-lg border border-line bg-card p-4 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="font-semibold text-accent">{kathaName(e.katha, t)}{e.days ? ` • ${e.days} ${t("दिन")}` : ""}</p>
          <p className="text-sm text-ink-soft">{day(e.date1, t.locale)}{e.date2 ? ` ${t("या")} ${day(e.date2, t.locale)}` : ""} • {place}</p>
        </div>
        <span className={`rounded-sm px-2 py-0.5 text-xs font-semibold ${tone[e.status]}`}>{t(statusLabel[e.status])}</span>
      </div>

      <p className="mt-3"><span className="font-semibold">{e.name}</span>{e.org && <span className="text-ink-soft"> • {e.org}</span>}</p>
      <div className="mt-2 flex flex-wrap gap-2 text-sm font-semibold">
        <a href={`tel:${tel}`} className="rounded-md bg-forest px-3 py-1.5 text-paper">📞 {tel}</a>
        <a href={wa} rel="noopener" target="_blank" className="rounded-md bg-[#1d7a46] px-3 py-1.5 text-white">WhatsApp</a>
        {e.email && <a href={`mailto:${e.email}?subject=${encodeURIComponent(`कथा अनुरोध ${e.ref}`)}`} className="rounded-md border border-line px-3 py-1.5">✉️ ईमेल</a>}
      </div>

      <details className="group mt-3 text-sm">
        <summary className="cursor-pointer select-none text-ink-soft">
          {e.ref} • {when(e.created_at, t.locale)}{e.follow_up && <span className={overdue ? "font-semibold text-[#a42b1c]" : ""}> {t("• फ़ॉलो-अप")} {day(e.follow_up, t.locale)}</span>}
          {e.notes && " • 📝"}
        </summary>
        <dl className="mt-3 grid gap-x-4 gap-y-1 sm:grid-cols-[9rem_1fr]">
          {e.audience && <><dt className="text-ink-soft">{t("श्रोता")}</dt><dd>{e.audience}</dd></>}
          {e.stay && <><dt className="text-ink-soft">{t("ठहराव")}</dt><dd>{e.stay}</dd></>}
          {e.travel && <><dt className="text-ink-soft">{t("यात्रा")}</dt><dd>{e.travel}</dd></>}
          {e.message && <><dt className="text-ink-soft">{t("संदेश")}</dt><dd className="whitespace-pre-line">{e.message}</dd></>}
          <dt className="text-ink-soft">{t("भाषा")}</dt><dd>{e.locale === "en" ? "English" : t("हिन्दी")}</dd>
        </dl>

        <form action={saveNote} className="mt-3 grid gap-2 sm:grid-cols-[1fr_11rem_auto] sm:items-end">
          <input type="hidden" name="id" value={e.id} />
          <label className="block"><span className="text-ink-soft">{t("कार्यालय नोट")}</span>
            <textarea name="notes" rows={2} defaultValue={e.notes ?? ""} className="mt-1 w-full rounded-md border border-line bg-paper px-2 py-1.5" />
          </label>
          <label className="block"><span className="text-ink-soft">{t("फ़ॉलो-अप तिथि")}</span>
            <input type="date" name="follow_up" defaultValue={e.follow_up?.slice(0, 10) ?? ""} className="mt-1 w-full rounded-md border border-line bg-paper px-2 py-1.5" />
          </label>
          <button className="rounded-md border border-accent px-3 py-1.5 font-semibold text-accent hover:bg-accent hover:text-paper">{t("सहेजें")}</button>
        </form>
      </details>

      <form action={setStatus} className="mt-3 flex flex-wrap gap-2 border-t border-line pt-3">
        <input type="hidden" name="id" value={e.id} />
        {STATUSES.filter((s) => s !== e.status).map((s) => (
          <button key={s} name="status" value={s} className="rounded-full border border-line px-3 py-1 text-sm hover:border-accent">
            → {t(statusLabel[s])}
          </button>
        ))}
      </form>
    </li>
  );
}
