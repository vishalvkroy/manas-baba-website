# Manas Baba Website

Official website for **Bal Vyas Manas Ji Maharaj** (बाल व्यास मानस जी महाराज). Hindi first, with a full English version.

Full plan: [Manas Baba Website: Project Plan](https://claude.ai/artifact/PtQddmTNQ1j9e1wLSo6jnj)

## Goals

- Organisers can request a Ram Katha or Bhagwat Katha booking from a phone in under 2 minutes.
- Devotees find upcoming kathas by state and city, with videos one tap away.
- Gau Mata Rashtramata Abhiyan and seva projects get their own pages.
- Loads in under 2.5 s on a mid-range Android phone on 4G.
- Maharaj ji's team updates events, photos, videos and news without a developer.

## Sections

Home · About (biography, spiritual journey, mission) · Katha (Ram, Bhagwat, Shiv Mahapuran, pravachan) · Events (by state) · Gau Abhiyan · Seva and projects · Media (videos, photos, news) · Contact (booking, donate)

## Stack

- **Next.js 16** (App Router, Cache Components, Turbopack), TypeScript, Tailwind CSS 4
- Hindi at `/`, English at `/en` (`src/proxy.ts` rewrites root paths to `app/[lang]`)
- **Sanity** (free plan) for events, gallery photos, videos and contact details; everything else in `src/content/data.ts`
- **Neon Postgres** stores booking enquiries (`db/schema.sql`); the site uses an insert-only role
- Hosted on **Cloudflare Workers** via OpenNext (free plan), live at https://manasjimaharaj.com since Dec 21 2026 (www and the workers.dev preview redirect there). `.github/workflows/cloudflare-deploy.yml` deploys on push

## Run it

```bash
npm install
cp .env.example .env.local   # optional
npm run dev                   # http://localhost:3000
npm run build && npm start    # production check
```

## How it is built

| Concern | Where | Notes |
| --- | --- | --- |
| Routing and language | `src/proxy.ts`, `src/i18n/` | Hindi canonical at root, `/hi/*` 308-redirects to root, UI strings in `dictionary.ts` |
| Content | `src/lib/content.ts`, `src/lib/sanity.ts`, `src/content/` | Sanity first, built-in content as fallback; cached and refreshed every 5 minutes |
| Events | `getEventsSplit()` | `"use cache"` + `cacheLife("hours")`: past events drop off automatically, `cacheTag("events")` for CMS webhooks |
| SEO | `src/lib/seo.ts`, `app/sitemap.ts`, `app/robots.ts`, `components/JsonLd.tsx` | Canonical + hreflang on every page, sitemap with language pairs, JSON-LD for Person, WebSite, Event, BreadcrumbList, OG image |
| State pages | `/events/state/[state]` | Real URLs per state (for searches like "भागवत कथा राजस्थान") instead of query filters |
| Booking | `lib/booking.ts`, `components/BookingForm.tsx` | Server Action, works without JS, honeypot spam check, Indian mobile validation, saved to Neon over HTTP (`@neondatabase/serverless`, insert-only role), optional alerts via webhook or Resend (plain `fetch`, no SDK) |
| Photos | `src/assets/photos/`, `src/content/photos.ts` | Static imports, so `next/image` knows each size, adds a blur placeholder and serves AVIF/WebP at the width the layout needs. Hero portrait is the preloaded LCP image; the gallery is a CSS-columns masonry with no JS |
| Performance | everywhere | Server Components by default; only 4 tiny client islands (language switch, booking form, video facade, design switch). Mobile menu is a native `<details>`; reveals are CSS scroll-driven animations; YouTube loads only on tap; fonts self-hosted and subset |

All pages are prerendered at build time (68 static pages).

### Design directions

Direction A "Vrindavan Saffron" is the default; Direction B "Temple Ivory" is `[data-theme="ivory"]` in `globals.css`. The floating **Design A / B** button switches between them for the client review. Set `NEXT_PUBLIC_DESIGN_PREVIEW=off` to hide it.

### Placeholders to replace

Everything marked `[नमूना]`/`[Sample]` or `example.com` in `src/content/data.ts`: phone, WhatsApp, email, UPI, events, YouTube video IDs, and social links. Photos are real (from the client) and live in `src/assets/photos/`.

## Editing content (Sanity)

- Studio: https://manas-baba.sanity.studio (project `19qpshhp`, dataset `production`, public read)
- Editable there: **Katha events** (poster, programme, guests, organiser mobile), **Gallery photos**, **Videos** (paste a YouTube link), **Banners / ads** and **Contact and donation details**.
- **Banner / ad / विज्ञापन** controls what is promoted and when: pick where it shows (home page big banner, events page big banner, thin strip on every page), set *Show from* / *Show until*, switch it off at any time, and use *Priority* when several are live in one place. Pick an event to get its poster, dates, programme and call button automatically; banners about an event stop after its last day.
- Without a live home banner, the home page spotlights the next event ticked *Feature on home page* (optionally limited by *Feature from* / *Feature until*).
- **Booking enquiries** from the site appear under *Katha booking enquiry* with a status (new, called, confirmed, declined) and office notes. They are also kept in Neon as a permanent record. Their ids start with `enquiries.`, which keeps them private even though the dataset is publicly readable.
- **Videos**: set the YouTube channel link in *Contact and donation details* and the latest uploads appear by themselves (public RSS feed, no API key). Videos added by hand come first.
- **Messages / संदेश**: upload a phone video (or paste a YouTube link) with a heading and a few lines. The newest one marked *Show on home page* appears on the home page; all appear on the media page, and on the linked event's page. Short clips are served from Sanity's CDN; long videos belong on YouTube.
- **Live now**: give an event a *Live stream link* and a red bar shows across the site on each katha day, from the first session time for 4 hours.
- **Donations**: set the UPI ID (and the account name) and a scan-to-pay QR with amount buttons appears on the seva, gau abhiyan and contact pages. Phones get a button that opens the UPI app with the amount filled in.
- Hindi fields are required; English falls back to Hindi when left empty.
- Publish, then the change shows after the next deploy (any push, or run the Cloudflare deploy workflow). With R2 enabled for the page cache, it shows within about 5 minutes with no deploy.
- If a type has nothing published in Sanity, the site uses the built-in content for it (`src/content`), so the samples stay until real items are added.
- Schema source: `sanity/schema.js`. It is deployed to the Sanity-hosted Studio (no Studio code in this repo); change it there and redeploy the schema.
- Invite the office at https://www.sanity.io/manage → project → Members (free plan).

## Environment variables (Cloudflare Worker secrets; NEXT_PUBLIC_* are set in the deploy workflow)

| Name | Purpose |
| --- | --- |
| `DATABASE_URL` | Neon, insert-only `site_writer` role (booking records) |
| `SANITY_WRITE_TOKEN` | Sanity Editor token, so enquiries appear in the Studio |
| `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` | Instant Telegram alert per enquiry (several chat ids, comma-separated) |
| `NEXT_PUBLIC_NOINDEX` | `1` on the preview so search engines skip it |

## Timeline (target)

| Phase | Dates |
| --- | --- |
| Prototype, 2 design directions | 1 to 8 Dec 2026 |
| Design sign-off | 12 Dec 2026 |
| Build site and content panel | 14 to 26 Dec 2026 |
| Content entry | 21 Dec 2026 to 2 Jan 2027 |
| Testing, SEO, speed | 28 Dec 2026 to 6 Jan 2027 |
| Launch | 8 Jan 2027 |

## Status

Prototype built with sample content. Client answers to the 8-question brief are pending. Nothing is deployed and no domain is registered yet.
