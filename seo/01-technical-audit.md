# 01 — Website and technical SEO audit

**Project:** Official website of Bal Vyas Manas Ji Maharaj
**Research date:** 6 December 2026
**Scope:** Phase 1, research only. No code was changed for this audit.
**Audited:** the live preview `https://manas-baba-preview.netlify.app`, the production domain `manasjimaharaj.com`, and the repository `vishalvkroy/manas-baba-website` (branch `feat/nextjs-prototype`, commit `04b1bbd`).

Raw evidence is in `seo/evidence/`:
- `2026-12-06-live-audit-summary.json`: robots, sitemap, redirects, internal links, headers, bot access and the production domain.
- `2026-12-06-live-pages.jsonl`: title, description, canonical, hreflang, H1/H2 and structured data for every sitemap URL.
- `2026-12-06-lighthouse-and-domain.txt`: Lighthouse lab scores and the production domain's HTTP response.

All live checks ran from a GitHub Actions runner (US region) using plain GET requests.

## How to read this report

| Label | Meaning |
|---|---|
| **Verified** | Observed directly in a live HTTP response or in the code, with evidence cited |
| **Estimate** | A measured number that depends on test conditions (for example Lighthouse lab data) |
| **Hypothesis** | A likely explanation that has not been confirmed |
| **Unavailable** | Data we could not obtain, and why |

Confidence is given as High, Medium or Low.

### Data sources and their limits

| Source | Status | Note |
|---|---|---|
| Live HTTP crawl of the preview (54 URLs) | Available | 2 of 54 requests timed out once; they returned 200 on the link check |
| Lighthouse 12.6.1, mobile lab run | Available | One run per page from a US runner. These are lab numbers, not real-user data |
| Google PageSpeed Insights API | **Unavailable** | Returned HTTP 429 (shared daily quota exhausted). Needs a free Google API key |
| Chrome UX Report (real-user Core Web Vitals) | **Unavailable** | The site has no public traffic yet, so there is no field data |
| Google Search Console | **Unavailable** | No property is set up. Indexing cannot be verified until the domain is live and verified |
| Bing Webmaster Tools | **Unavailable** | Not set up |
| Semrush, Ahrefs, DataForSEO | **Unavailable** | No API credentials are configured. The installed skills that depend on them were not used |

**Important:** the preview is deliberately blocked from search engines. It sends `Disallow: /` in robots.txt and a `noindex` meta tag, controlled by `NEXT_PUBLIC_NOINDEX=1`. Nothing on the preview is, or should be, indexed. This audit therefore judges whether the site will be indexable and correct once it launches on the production domain.

---

## Executive summary

The technical foundation is strong. It is server-rendered Next.js 16 with complete bilingual URLs and canonical, hreflang, breadcrumb, Person, WebSite, Event and Article structured data. HTTPS, security headers and AI-crawler access are all fine. Accessibility and best-practice scores are 96–100.

The problems are mostly about launch readiness and content:

1. **The production domain does not serve the site.** `manasjimaharaj.com` resolves, but returns HTTP 403 over http, and the HTTPS handshake fails. **P0 before launch.**
2. **Every canonical, hreflang and sitemap URL points at the preview host.** `NEXT_PUBLIC_SITE_URL` is not set to the production domain. If launched as-is, Google would be told the canonical site is the netlify.app address. **P0 at launch.**
3. **The language switcher produces broken links in the server HTML on Hindi pages.** It links to `/en/hi/about` and similar, which return 404. 24 broken internal links were found. **P0.**
4. **An unknown event URL returns HTTP 500 instead of 404,** for example `/events/no-such-event`. **P1.**
5. **26 state pages (13 states × 2 languages) are thin.** Most list no events, and their meta descriptions are 19–30 characters. Search engines can treat these as doorway or low-quality pages. **P1.**
6. **Inner pages have no `og:image`.** Shares on WhatsApp and Facebook show no picture for any page except the home page and event pages. **P1**, because WhatsApp sharing is a main channel for this audience.
7. **Placeholder content is still published.** The biography paragraphs are marked `[नमूना]` (sample), katha schedules say "(sample)", and the footer says the site is a prototype. This must be replaced with verified content before launch. **P0 for launch, content dependency.**
8. **Mobile Largest Contentful Paint is 3.5–4.2 s in the lab** (target under 2.5 s). On the home page, Total Blocking Time is 640 ms. **P2.**
9. **The Person markup has an empty `sameAs`** because no verified social or YouTube profiles are set yet. This weakens entity recognition for a name that collides heavily with "मानस" (the Ramcharitmanas). **P1**; see the competitor report.

---

## Findings by priority

### Critical (P0)

#### C1. Production domain is not connected to the site
- **Evidence (Verified, High):**
  - `manasjimaharaj.com` and `www.manasjimaharaj.com` both resolve to `15.197.148.33` and `3.33.130.190`.
  - `http://manasjimaharaj.com/` returns `403 Forbidden — Request forbidden by administrative rules.`
  - `https://` fails with `SSL: UNEXPECTED_EOF_WHILE_READING`.
  - Source: `seo/evidence/2026-12-06-live-audit-summary.json` → `production`, and `2026-12-06-lighthouse-and-domain.txt`.
- **Hypothesis (Medium):** these are anycast addresses used for registrar parking or forwarding (commonly GoDaddy). The domain appears registered but parked. Confirm in the registrar account.
- **Impact:** the official domain shows an error page. Nothing can be indexed, and any links people share today lead nowhere.
- **Recommendation:** at launch, add the domain to the Netlify site, point DNS at Netlify through Cloudflare DNS-only, and let Netlify issue the certificate. Redirect `www` to the apex (or the reverse) with a 301.
- **Affected URLs:** the whole production domain. **Effort:** Low (about 30 minutes plus DNS propagation). Needs vishal's go and registrar access.

#### C2. Canonical host is the preview, not the production domain
- **Evidence (Verified, High):**
  - Every canonical and hreflang URL and all 27 `<loc>` entries in `/sitemap.xml` use `https://manas-baba-preview.netlify.app`. See `live-pages.jsonl` → `canonical`, and `sitemap.hosts`.
  - Code: `src/lib/site.ts` reads `NEXT_PUBLIC_SITE_URL` and falls back to `https://example.com`. On Netlify it is set to the preview host.
- **Impact:** if launched without changing it, Google is told the preview is the canonical site, which splits or loses indexing.
- **Recommendation:** at launch, set `NEXT_PUBLIC_SITE_URL=https://manasjimaharaj.com` and remove `NEXT_PUBLIC_NOINDEX` on production only. Keep the preview noindexed as its own site, or delete it after launch. Add a build-time check that fails if the canonical host is not the production domain in production.
- **Effort:** Low (environment variables plus a small guard).

#### C3. Broken language-switch links on Hindi pages (24 broken URLs)
- **Evidence (Verified, High):**
  - The internal link check found 24 URLs returning 404, all shaped `/en/hi/<path>`: `/en/hi/about`, `/en/hi/katha/shrimad-bhagwat-katha`, `/en/hi/events/state/bihar`, and so on. See `live-audit-summary.json` → `internal_links.non_200`.
  - Cause (Verified, in code): `src/components/LangSwitch.tsx` builds the English link from `usePathname()`. On Hindi pages, which are served at `/x` but rewritten internally to `/hi/x` by `src/proxy.ts`, the server render sees `/hi/x` and produces `/en/hi/x`.
- **Impact:** crawlers follow these links from every Hindi page into 404s. Hindi-to-English link equity is lost, and the crawl budget is wasted. Users with JavaScript may be corrected after hydration; crawlers reading raw HTML are not.
- **Recommendation:** strip a leading `/hi` in LangSwitch, or better, compute the alternate URL on the server from the route.
- **Affected URLs:** every Hindi page (27). **Effort:** Low.

#### C4. Placeholder and sample content is published
- **Evidence (Verified, High):**
  - `src/content/data.ts` biography paragraphs begin `[नमूना]`.
  - Katha schedules say "(नमूना)" or "(sample)".
  - Footer text says "Prototype: all dates, numbers and details are samples."
  - The office address is marked "(to confirm)".
  - 14 occurrences of sample markers in `data.ts`.
- **Impact:** thin, untrustworthy content on the pages that matter most for E-E-A-T (About, Katha) and for brand queries.
- **Recommendation:** collect the verified biography, schedules and contact details from the client (the 8-question brief is still unanswered), then remove every sample marker. Do not launch with any placeholder text.
- **Effort:** Content dependency on the client; Low engineering effort.

### High priority (P1)

#### H1. Unknown event URLs return 500, not 404
- **Evidence (Verified, High):** `/events/no-such-event` returns `500`, while `/this-page-does-not-exist` returns `404`. See `redirects`.
- **Impact:** a server error on mistyped, expired or old links is a poor signal to Google and a bad experience for users.
- **Hypothesis (Medium):** `notFound()` inside a dynamic segment not listed by `generateStaticParams`, under Cache Components, is surfacing as an error on Netlify. Reproduce locally and fix.
- **Effort:** Low to Medium.

#### H2. Thin state landing pages (26 URLs)
- **Evidence (Verified, High):**
  - `/events/state/<state>` and `/en/events/state/<state>` exist for 13 states.
  - Their meta descriptions are 19–30 characters and identical to the title. Code: `src/app/[lang]/events/state/[state]/page.tsx:22` sets `description: title`.
  - The single real event in the data is in Bihar, so the other 12 states list no events.
  - All 26 are in the sitemap.
- **Impact:** near-empty, templated pages for many regions match Google's doorway and thin-content patterns. This is exactly what the brief says to avoid.
- **Recommendation:**
  - `noindex` any state page with no upcoming or past events, and remove it from the sitemap until it has real event history.
  - Write unique descriptions from real data.
  - Revisit city and state pages in Phase 5 (information architecture), using keyword evidence.
- **Effort:** Low.

#### H3. No share image on inner pages
- **Evidence (Verified, High):** `og:image` appears only on `/`, `/en` and the event page. All other 50 sampled URLs have no `og:image`. See `live-pages.jsonl` → `og_image`. The cause in code is that `pageMetadata()` in `src/lib/seo.ts` replaces `openGraph` without images, so the root `opengraph-image` is not inherited.
- **Impact:** links to About, Katha, Contact and Media shared on WhatsApp or Facebook show no picture, so fewer people click them.
- **Recommendation:** fall back to the default image in `pageMetadata`. Generate per-katha and per-event images.
- **Effort:** Low.

#### H4. Person entity is under-specified
- **Evidence (Verified, High):**
  - The layout JSON-LD `Person` has `sameAs: []`, because `profile.social` is empty until the YouTube, Instagram and Facebook links are entered in the Studio.
  - `jobTitle: "Katha Vyas"` is set.
  - There is no `image`, `knowsAbout`, `alternateName` variants or `birthPlace`; these must only be added if verified.
- **Context:** the competitor research found that searches for "Manas Ji Maharaj" and "मानस जी महाराज" return nothing about him. The Hindi query is read as the Ramcharitmanas. See `02-competitor-intelligence.md`.
- **Recommendation:**
  - Add the verified profile URLs.
  - Add `image` and `alternateName` with all verified spellings.
  - Keep one consistent name string across the site, YouTube and social profiles.
- **Effort:** Low, once the client supplies the links.

#### H5. Short or generic meta descriptions on key pages
- **Evidence (Verified, High):** description lengths from `live-pages.jsonl`:

  | Page | Length (characters) |
  |---|---|
  | `/en/media` | 40 |
  | `/media` | 41 |
  | `/en/katha/pravachan-satsang` | 53 |
  | `/en/contact` | 71 |
  | `/contact` | 60 |

  Titles are short, for example `About | Manas Ji Maharaj`, which is 24 characters. They don't contain the commercial terms people search for (Bhagwat Katha booking, कथा वाचक).
- **Recommendation:** rewrite titles and descriptions in Phase 3 from the keyword research, not guesses.
- **Effort:** Low.

### Medium priority (P2)

#### M1. Mobile LCP above 2.5 s, high TBT on the Hindi home page
- **Evidence (Estimate, Medium, one lab run each, Lighthouse 12.6.1 mobile):**

  | Page | Perf | LCP | TBT | CLS | FCP | TTFB |
  |---|---|---|---|---|---|---|
  | `/` | 70 | 4.0 s | 640 ms | 0.003 | 1.8 s | 210 ms |
  | `/en` | 85 | 4.2 s | 130 ms | 0.003 | 1.3 s | 260 ms |
  | `/en/events` | 84 | 3.5 s | 330 ms | 0.003 | 1.2 s | 170 ms |
  | `/en/contact` | 89 | 3.7 s | 60 ms | 0.003 | 1.1 s | 450 ms |
  | `/en/media` | 85 | 4.1 s | 150 ms | 0.003 | 1.4 s | 170 ms |

  Layout stability is excellent and server response time is good.
- **Hypotheses (Medium):**
  - On the home page, LCP is the hero portrait, delayed by the door-opening animation and clip/mask on the image.
  - Hindi pages load two Devanagari font families (Mukta and Tiro Devanagari Hindi) plus two Latin families.
  - The TBT difference between `/` and `/en` is likely the heavier Devanagari font work plus hydration; it needs a trace to confirm.
- **Recommendation:**
  - Profile the hero; consider starting the door animation after LCP.
  - Subset or reduce the font weights.
  - Re-test with PageSpeed Insights once a key is available, and with real-user data after launch.
- **Effort:** Medium.

#### M2. Colour contrast failures
- **Evidence (Verified, High):** Lighthouse flags `color-contrast` on `/`, `/en` and `/en/events`. The likely cause is gold text (`--gold-ink`) on the dark hero and some small labels.
- **Recommendation:** adjust the colour tokens. Accessibility is also a ranking-adjacent quality signal.
- **Effort:** Low.

#### M3. Trailing-slash duplicates
- **Evidence (Verified, High):** `/events/` returns `200` instead of redirecting to `/events`, while `/en/` redirects correctly (308).
- **Impact:** low, because canonicals point at the slashless URL, but redirecting is cleaner.
- **Effort:** Low.

#### M4. Teachings pages have no H2 structure yet
- **Evidence (Verified):** `/teachings` has 0 H2 headings. This is expected because no teachings are published yet; it shows the fallback list.
- **Recommendation:** keep `/teachings` out of the sitemap, or `noindex` it, until at least 3 to 5 real teachings are published.
- **Effort:** Low.

### Low priority (P3)

- **L1. robots.txt has no AI-crawler policy.** On production it will be `Allow: /` for all bots. All search and AI bots tested received 200: Googlebot, OAI-SearchBot, PerplexityBot, Claude-SearchBot and Bingbot (Verified, High). Decide deliberately whether to allow AI training bots; search and answer bots should stay allowed.
- **L2. No `llms.txt`.** It is optional and has low impact.
- **L3. The default OG image has Latin text only.** The Devanagari font is not bundled in the OG renderer, so there is no Hindi share card.
- **L4. HSTS is sent twice in effect.** Netlify adds `max-age=31536000; includeSubDomains; preload` and overrides ours. It is harmless, but note that `preload` is Netlify's default.

---

## What is already good (verified)

| Area | Evidence |
|---|---|
| Framework and rendering | Next.js 16.4.6, React 19.3, App Router with Cache Components and Partial Prerendering. Pages are server-rendered HTML with full content, so they don't depend on JavaScript for indexing. `package.json`, build output |
| CMS | Sanity project `19qpshhp`, public read through the API CDN, 5-minute cache with local fallback content. `src/lib/sanity.ts`, `src/lib/content.ts` |
| Bilingual routing | Hindi at `/x`, English at `/en/x`, with `/hi/x` redirecting 308 to `/x`. `src/proxy.ts`, live redirects |
| Canonical and hreflang | Every page has a self-referencing canonical and 3 alternates (`hi-IN`, `en-IN`, `x-default`), mirrored in the sitemap: 27 URLs, 54 alternates. `live-pages.jsonl` |
| `html lang` | `hi-IN` or `en-IN` per locale. `src/app/[lang]/layout.tsx` |
| Headings | Exactly one H1 on every page checked (52 of 52) |
| Structured data | `WebSite` and `Person` on every page; `BreadcrumbList` on inner pages; `Event` on event pages; `Article` on teaching pages. All parsed as valid JSON |
| Images | `next/image` serves AVIF/WebP at responsive sizes with blur placeholders, and every image has alt text (0 missing in 52 pages) |
| HTTPS and headers | HTTP redirects to HTTPS with a 301. CSP, HSTS, X-Frame-Options, Referrer-Policy, COOP and Permissions-Policy are all present. Lighthouse Best Practices scores 100 |
| Layout stability | CLS 0.003 on all pages tested |
| Accessibility | Lighthouse 96–100 |
| Crawler access | No WAF or CDN blocking of search or AI bots |
| 404 page | Generic unknown paths return a real 404 |

## Pages and features not yet present

These are confirmed absent from the code and the live site. Whether to build them is decided in Phase 5 (information architecture):
- A dedicated "Organise a katha / book a katha" landing page. Booking currently lives at `/contact#book`.
- A Pravachan section with individual pages.
- Past-event recap pages. Events exist as pages, but only one real event is in the data.
- A press or media coverage page.
- A shop.

## Verification still to do after launch

1. Verify the domain in Google Search Console (DNS TXT record) and Bing Webmaster Tools, then submit the sitemap.
2. Use URL Inspection on `/`, `/en`, `/about`, `/contact#book` (the booking form) and one event page to confirm indexing. A page loading successfully does not mean it is indexed.
3. Run PageSpeed Insights with an API key on the production URLs. Monitor Core Web Vitals field data once traffic exists, typically after 28 days.
4. Rerun this crawl against production to confirm the canonical host, sitemap host and robots rules.

## Recommended fix order (for approval; not implemented)

| # | Fix | Priority | Effort |
|---|---|---|---|
| 1 | Fix the LangSwitch `/en/hi/...` links | P0 | Low |
| 2 | Production environment: `NEXT_PUBLIC_SITE_URL`, noindex only on preview, plus a guard | P0 | Low |
| 3 | Event 404 instead of 500 | P1 | Low–Med |
| 4 | `noindex` and drop from sitemap the empty state pages and `/teachings` until they have content | P1 | Low |
| 5 | Default `og:image` on all pages | P1 | Low |
| 6 | Person `sameAs`, `image` and `alternateName` once verified links arrive | P1 | Low |
| 7 | Contrast fixes | P2 | Low |
| 8 | Hero LCP and font loading | P2 | Medium |
| 9 | Trailing-slash redirect | P2 | Low |
| 10 | Connect the production domain | P0 at launch | Low, needs go |
| 11 | Replace all sample content | P0 at launch | Client content |
