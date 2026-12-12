import { kathas, states } from "@/content/data";
import { countryOf } from "@/content/countries";
import { isAdmin, listEnquiries, statusLabel, todayIST, type Filter } from "@/lib/admin";

export const dynamic = "force-dynamic";

const cell = (v: unknown) => {
  const s = v == null ? "" : String(v);
  // Quote everything; a leading = + - @ tab or CR is prefixed so spreadsheets never run it as a formula.
  return `"${(/^[=+\-@\t\r]/.test(s) ? `'${s}` : s).replace(/"/g, '""')}"`;
};

/** CSV of the current view (same filters as the board), opened by Excel with Hindi intact. */
export async function GET(req: Request) {
  if (!(await isAdmin())) return new Response("Unauthorized", { status: 401 });
  const sp = new URL(req.url).searchParams;
  const view = (["new", "contacted", "confirmed", "declined", "today", "all"].includes(sp.get("view") ?? "") ? sp.get("view") : "all") as Filter["view"];
  const { rows } = await listEnquiries({ view, q: sp.get("q") || undefined, katha: sp.get("katha") || undefined, state: sp.get("state") || undefined }, 5000);
  const head = ["संदर्भ", "प्राप्त", "स्थिति", "कथा", "तिथि", "दूसरी तिथि", "दिन", "देश", "राज्य", "शहर", "स्थान", "श्रोता", "नाम", "संस्था", "मोबाइल", "ईमेल", "ठहराव", "यात्रा", "संदेश", "नोट", "फ़ॉलो-अप"];
  const lines = rows.map((e) => [
    e.ref, new Date(e.created_at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }), statusLabel[e.status],
    kathas.find((k) => k.slug === e.katha)?.name.hi ?? e.katha, e.date1?.slice(0, 10), e.date2?.slice(0, 10), e.days, countryOf(e.country)?.name.hi ?? e.country,
    states.find((s) => s.slug === e.state)?.name.hi ?? e.state, e.city, e.venue, e.audience, e.name, e.org, e.phone, e.email,
    e.stay, e.travel, e.message, e.notes, e.follow_up?.slice(0, 10),
  ].map(cell).join(","));
  return new Response(`﻿${[head.map(cell).join(","), ...lines].join("\r\n")}`, {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": `attachment; filename="katha-enquiries-${view}-${todayIST()}.csv"`,
      "cache-control": "private, no-store",
    },
  });
}
