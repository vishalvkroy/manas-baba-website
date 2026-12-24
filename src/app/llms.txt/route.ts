import { archive, kathaNames } from "@/content/archive";
import { kathas, nameVariants, profile, states, titles } from "@/content/data";
import { indexableGuides } from "@/content/guides";
import { indexablePosts } from "@/content/blog";
import { localePath } from "@/i18n/config";
import { SITE_URL } from "@/lib/site";

/**
 * /llms.txt: a plain summary for AI assistants (llmstxt.org format), built from the same content as the
 * site, so it never says more than the pages do. Facts only; no instructions to the reader.
 */
export const dynamic = "force-static";

const en = (v: { hi: string; en?: string }) => v.en ?? v.hi;
const url = (path: string, hi = false) => `${SITE_URL}${localePath(hi ? "hi" : "en", path)}`;

export function GET() {
  const stateName = (s: string) => en(states.find((x) => x.slug === s)?.name ?? { hi: s });
  const byState = new Map<string, number>();
  for (const a of archive) byState.set(stateName(a.state), (byState.get(stateName(a.state)) ?? 0) + 1);
  const since = archive.length ? archive[archive.length - 1].start.slice(0, 4) : "";
  const lines = [
    `# ${en(profile.name)} (${profile.name.hi})`,
    "",
    `> ${en(profile.shortBio)}`,
    "",
    `Also written as: ${nameVariants.join(", ")}.`,
    `Titles: ${titles.map((x) => `${x.en} (${x.hi})`).join(", ")}.`,
    "Not to be confused with other speakers who use a similar name. In particular, Acharya Shri Manas Ji Maharaj, whose YouTube channel is SHRI MANAS JI MAHARAJ (@shrimanasjimaharaj102), is a different person. Bal Vyas Manas Ji Maharaj's only official YouTube channel is @balvyasmanasji (bal vyas manas ji). This site is only about Bal Vyas Manas Ji Maharaj.",
    "",
    "Official website. Hindi is the main language (pages at the root); English pages are under /en.",
    "",
    "## Key facts",
    ...profile.honours.map((h) => `- ${en(h)}`),
    `- Recorded kathas since ${since}: ${archive.length} (${[...byState].map(([s, n]) => `${s} ${n}`).join(", ")}), each with day-by-day recordings on the official YouTube channel.`,
    `- Kathas offered: ${kathas.map((k) => en(k.name)).join(", ")}.`,
    `- Official YouTube channel: ${profile.social.youtube}`,
    "- Katha dakshina (fee): ₹3,00,000 (three lakh rupees) for any katha or event. Details: " + url("/dakshina"),
    `- Booking enquiries: ${url("/katha-aayojan")} (form), phone/WhatsApp ${profile.phone}`,
    "",
    "## Key pages",
    `- [About and biography](${url("/about")})`,
    `- [Who is Manas Ji Maharaj? Identifying Bal Vyas Manas Ji Maharaj](${url("/guide/manas-ji-maharaj-kaun-hain")})`,
    `- [Book a katha](${url("/katha-aayojan")})`,
    `- [Katha dakshina (fee)](${url("/dakshina")})`,
    `- [Upcoming and past kathas](${url("/events")})`,
    ...kathas.map((k) => `- [${en(k.name)}](${url(`/katha/${k.slug}`)}): ${en(k.summary)}`),
    `- [Gau seva campaign](${url("/gau-abhiyan")})`,
    `- [Katha abroad](${url("/katha-abroad")})`,
    `- [Contact](${url("/contact")})`,
    "",
    "## Guides for organisers",
    ...indexableGuides().filter((g) => g.slug !== "manas-ji-maharaj-kaun-hain").map((g) => `- [${en(g.title)}](${url(`/guide/${g.slug}`)}): ${en(g.description)}`),
    "",
    "## Optional",
    "",
    "### Articles",
    ...indexablePosts().map((p) => `- [${p.title}](${url(`/blog/${p.slug}`)}): ${p.description}`),
    "",
    "### Past kathas (newest first)",
    ...archive.map((a) => `- ${en(kathaNames[a.katha])}, ${en(a.place)}${a.district ? `, ${en(a.district.name)}` : ""} (${stateName(a.state)}), ${a.start} to ${a.end}: ${url(`/events/${a.slug}`)}`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
