import { redirect } from "next/navigation";
import Link from "@/components/Link";
import { listEnquiries, requireAdmin } from "@/lib/admin";
import { AdminTop, SetupNote } from "./ui";
import { logout } from "./actions";
import { adminT } from "./lang";

const TILES = [
  { href: "/admin/events/new", icon: "➕", title: "नया कार्यक्रम जोड़ें", text: "कथा की तिथि, स्थान और पोस्टर" },
  { href: "/admin/events", icon: "📅", title: "कार्यक्रम", text: "बदलें, छुपाएँ या दिखाएँ" },
  { href: "/admin/live", icon: "🔴", title: "अभी लाइव हैं", text: "वेबसाइट पर लाइव पट्टी चालू/बंद" },
  { href: "/admin/banners", icon: "📢", title: "सूचना / बैनर", text: "घोषणा और विज्ञापन" },
  { href: "/admin/messages", icon: "🎙️", title: "संदेश", text: "महाराज जी का वीडियो या संदेश" },
  { href: "/admin/videos", icon: "▶️", title: "वीडियो", text: "YouTube के कथा वीडियो" },
  { href: "/admin/photos", icon: "🖼️", title: "फ़ोटो", text: "कथा की फ़ोटो जोड़ें या छुपाएँ" },
  { href: "/admin/enquiries", icon: "🙏", title: "बुकिंग अनुरोध", text: "कथा आयोजन के अनुरोध" },
  { href: "/admin/history", icon: "🕘", title: "बदलावों की सूची", text: "किसने क्या बदला, और वापस करें" },
];

/** Office home: one big tile per job, readable on a phone. */
export default async function AdminHome({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const t = await adminT();
  await requireAdmin();
  const sp = await searchParams;
  // Old links (Telegram alerts, bookmarks) pointed at the enquiries board here.
  if (sp.view || sp.q) redirect(`/admin/enquiries?${new URLSearchParams(sp as Record<string, string>)}`);
  const fresh = await listEnquiries({ view: "new" }, 1).then((d) => d.count.new ?? 0, () => 0);
  return (
    <main className="mx-auto max-w-2xl px-4 pb-16">
      <AdminTop title={t("जय श्री राधे 🙏")} back={null} />
      <SetupNote />
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {TILES.map((tile) => (
          <li key={tile.href}>
            <Link href={tile.href} className="flex h-full items-center gap-4 rounded-2xl border border-line bg-card p-5 shadow-sm hover:border-brand active:scale-[.99]">
              <span aria-hidden className="text-4xl">{tile.icon}</span>
              <span>
                <span className="block text-xl font-semibold text-accent">
                  {t(tile.title)}
                  {tile.href === "/admin/enquiries" && fresh > 0 && <span className="ml-2 rounded-full bg-brand px-2 py-0.5 text-sm text-brand-ink">{fresh} {t("नए")}</span>}
                </span>
                <span className="mt-0.5 block text-ink-soft">{t(tile.text)}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <form action={logout} className="mt-8 text-center"><button className="text-ink-soft underline">{t("लॉग आउट")}</button></form>
    </main>
  );
}
