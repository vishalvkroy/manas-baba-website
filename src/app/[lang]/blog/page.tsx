import Link from "@/components/Link";
import { permanentRedirect } from "next/navigation";
import { getLocale } from "@/i18n/server";
import { posts } from "@/content/blog";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/Section";
import { Breadcrumbs } from "@/components/Breadcrumbs";

const title = "Articles for Hindu families and temple committees abroad";
const intro = "Hosting a katha outside India, following it live from another time zone, and the meaning behind the Bhagwat, the Gita and the Ramcharitmanas, in plain English.";

export async function generateMetadata() {
  return pageMetadata({ locale: "en", only: "en", path: "/blog", title, description: intro });
}

export default async function Blog() {
  if ((await getLocale()) !== "en") permanentRedirect("/en/blog");
  // Reviewed articles first; the ones awaiting review are still readable but listed after.
  const list = [...posts].sort((a, b) => Number(b.approved) - Number(a.approved));
  return (
    <>
      <PageHeader title={title} intro={intro}>
        <Breadcrumbs locale="en" items={[{ name: "Katha abroad", path: "/katha-abroad" }, { name: "Articles", path: "/blog" }]} />
      </PageHeader>
      <ul className="mx-auto grid max-w-6xl gap-5 px-4 py-14 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <li key={p.slug}>
            <Link href={`/en/blog/${p.slug}`} className="group flex h-full flex-col rounded-2xl border border-line bg-card p-6 transition-shadow hover:shadow-lg">
              <span className="kicker text-gold-ink">{p.kind === "religious" ? "Scripture" : "For organisers"}</span>
              <h2 className="mt-2 font-display text-2xl text-accent group-hover:text-brand">{p.title}</h2>
              <p className="mt-3 flex-1 text-ink-soft">{p.summary}</p>
              <span className="link-arrow mt-4">Read <span className="arr" aria-hidden>→</span></span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
