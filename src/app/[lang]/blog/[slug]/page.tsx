import Link from "@/components/Link";
import { notFound, permanentRedirect } from "next/navigation";
import { localePath, t } from "@/i18n/config";
import { getLocale } from "@/i18n/server";
import { getPost, posts } from "@/content/blog";
import { getProfile } from "@/lib/content";
import { dateRange } from "@/lib/format";
import { abs, pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { AuthorBox, Byline } from "@/components/AuthorBox";
import { PageHeader } from "@/components/Section";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { PostSection } from "@/components/PostBody";

/** English articles for organisers and families abroad (src/content/blog.ts). */
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: PageProps<"/[lang]/blog/[slug]">) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return pageMetadata({ locale: "en", only: "en", path: `/blog/${slug}`, title: p.title, description: p.description, noindex: !p.approved });
}

export default async function PostPage({ params }: PageProps<"/[lang]/blog/[slug]">) {
  const [{ slug }, locale] = await Promise.all([params, getLocale()]);
  if (locale !== "en") permanentRedirect(`/en/blog/${slug}`);
  const post = getPost(slug);
  if (!post) notFound();
  const profile = await getProfile();
  const url = abs(localePath("en", `/blog/${slug}`));
  const related = post.related.map(getPost).filter((x) => x !== undefined);
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Article", headline: post.title, description: post.description, url, mainEntityOfPage: url, inLanguage: "en",
            dateModified: post.updated, datePublished: post.updated,
            author: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: t(profile.name, "en") },
            publisher: { "@type": "Person", "@id": `${SITE_URL}/#person` },
          },
          { "@type": "FAQPage", mainEntity: post.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
        ],
      }} />
      <PageHeader title={post.title} intro={post.summary}>
        <Breadcrumbs locale="en" items={[{ name: "Katha abroad", path: "/katha-abroad" }, { name: "Articles", path: "/blog" }, { name: post.title, path: `/blog/${slug}` }]} />
      </PageHeader>
      <article className="mx-auto max-w-3xl px-4 py-14 text-lg leading-relaxed">
        {!post.approved && <p role="note" className="mb-8 rounded-xl border border-gold bg-paper-2 p-4 text-base">This article is under review and will be published once Maharaj ji&apos;s office has confirmed it.</p>}
        <Byline p={profile} locale="en">Updated: <time dateTime={post.updated}>{dateRange(post.updated, post.updated, "en")}</time></Byline>
        <div className="space-y-12">
          {post.blocks.map((b) => <PostSection key={b.h} b={b} />)}
          <section>
            <h2 className="font-display text-3xl text-accent">Frequently asked questions</h2>
            <div className="mt-4 divide-y divide-line rounded-2xl border border-line bg-card">
              {post.faq.map((f) => (
                <details key={f.q} className="group p-5">
                  <summary className="cursor-pointer font-semibold marker:text-brand">{f.q}</summary>
                  <p className="mt-3 text-ink-soft">{f.a}</p>
                </details>
              ))}
            </div>
          </section>
          <AuthorBox p={profile} locale="en" />
        </div>
      </article>
      {related.length > 0 && (
        <aside className="border-t border-gold/40 bg-paper-2">
          <div className="mx-auto max-w-5xl px-4 py-12">
            <h2 className="mb-6 font-display text-2xl text-accent">More articles</h2>
            <ul className="grid gap-4 sm:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug}><Link href={`/en/blog/${r.slug}`} className="block h-full border border-gold/40 bg-card p-5 font-display text-xl text-accent hover:text-brand">{r.title}</Link></li>
              ))}
            </ul>
          </div>
        </aside>
      )}
      <section className="grain bg-paper-2">
        <div className="mx-auto max-w-3xl px-4 py-14 text-center">
          <h2 className="h-section text-accent">Host a katha in your city</h2>
          <p className="mt-4 text-lg text-ink-soft">For mandirs and associations in the UK, Europe, North America, Australia and beyond.</p>
          <Link href="/en/katha-abroad#enquiry" className="btn btn-primary mt-6">Send an enquiry <span className="arr" aria-hidden>→</span></Link>
        </div>
      </section>
    </>
  );
}
