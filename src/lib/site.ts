export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com").replace(/\/$/, "");

/** The production domain. An indexable build must use it as the canonical host (audit C2). */
export const PRODUCTION_URL = "https://manasjimaharaj.com";
if (process.env.NETLIFY && !process.env.NEXT_PUBLIC_NOINDEX && SITE_URL !== PRODUCTION_URL) {
  throw new Error(`Indexable Netlify build must set NEXT_PUBLIC_SITE_URL=${PRODUCTION_URL} (got ${SITE_URL}).`);
}
