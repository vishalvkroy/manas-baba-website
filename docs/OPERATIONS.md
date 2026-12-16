# Operations runbook

How the site is hosted, how much traffic it can take, and what to do when something breaks.

## Architecture

| Part | Service | Plan | Scales how |
|---|---|---|---|
| Pages, booking API, admin | Cloudflare Workers (`manas-ji-maharaj`) | Free | Runs in 300+ cities, no servers to size |
| CSS, JS, fonts, photos | Workers static assets | Free, unlimited | Served from the edge; never wakes the Worker |
| Pages' HTML | Prerendered at build (OpenNext static-assets cache) | Free | Served from cache; no database or CMS call per visit |
| Content (events, videos, messages) | Sanity API CDN | Free | Read at build and at most every 5 min |
| Enquiries | Neon Postgres | Free | A few writes per enquiry; autoscaling serverless |
| Bot protection | Cloudflare Turnstile | Free | Unlimited |

## Capacity

Measured on the live preview (Dec 12, 2026): 16,000 requests in 20 s from one machine (~930 req/s),
0 errors, median 25 ms, 97.5th percentile 46 ms. Compute is not the limit.

**The limit is the Workers Free request quota: 100,000 Worker requests a day** (resets 00:00 UTC).
Past it, pages return Cloudflare error 1027 until the reset. Static files don't count.

- Before Dec 12: one home page visit cost ~44 Worker requests (link prefetching + image resizing),
  so the quota meant roughly 2,000–3,000 visits a day.
- Now: links prefetch only on hover/touch and photos are pre-sized static files, so a page view costs
  1 request, plus 1 per page clicked. That's roughly **50,000+ page views a day on the free plan.**
- **Workers Paid ($5/month)** raises this to 10 million requests a month included (then $0.30 per
  million) with no daily cut-off. Switch before a big live event or launch campaign:
  Cloudflare dashboard → Workers & Pages → Plans.

## Abuse protection and rate limits

| Where | Limit | How |
|---|---|---|
| Booking form | 3 submits a minute per IP (shared across Cloudflare) + 5 per 10 min per instance | Workers Rate Limiting binding `BOOKING_LIMIT` + in-memory throttle |
| Booking form | Bots | Turnstile (managed) + hidden honeypot field |
| Booking form | Duplicates | Reference = hash of phone + katha + date; Neon unique key |
| Admin login | 5 tries a minute per IP + 5 wrong passwords per 15 min | `LOGIN_LIMIT` binding + in-memory throttle |

**At launch (free, on the manasjimaharaj.com zone):** add one WAF rate limiting rule
(Security → WAF → Rate limiting rules; the free plan includes one): e.g. block an IP for 10 s
after 60 requests in 10 s on `/*`, excluding `/_next/static/*`. WAF runs before the Worker, so a
scraper or flood is stopped without spending the daily Worker quota. Also turn on Bot Fight Mode.
These can't be set on the workers.dev preview.

## Office admin panel (/admin)

Hindi, phone-first: add/edit/hide events (poster upload, live link), "live now" switch, banners,
booking enquiries. Saves go to Sanity with Worker secret `SANITY_EDITOR_TOKEN` (Editor role only),
then expire the `cms` cache tag, so the next visit renders the change (seconds, no rebuild).
Pages are cached in R2 bucket `manas-next-cache` (with each data centre's free Cache API in front)
and cache tags live in D1 database `manas-next-tags`; otherwise pages re-render at most hourly,
which keeps R2 well inside its free tier. `GH_DEPLOY_TOKEN` is no longer used and can be deleted. The red live bar is decided
in the browser from the event/live windows, so it switches on and off on time on prebuilt pages.
A nightly rebuild (00:10 IST, from `main`) rolls finished kathas into "past" and banner dates over.

Worker bundle is ~2.7 MB gzip against the 3 MB free limit: keep new dependencies out of the server.

## Deploys

- Push to `feat/nextjs-prototype` or `main` → `.github/workflows/cloudflare-deploy.yml`:
  type check + lint → build → deploy → health check. **If the health check fails, the previous
  version is restored automatically** and the run fails (GitHub emails you).
- Deploys queue; they never cancel each other mid-way.
- Old CSS/JS/photos are kept for 14 days so open tabs from an older build still load styled.
- Each deploy uses ~5 GitHub Actions minutes (private repo free tier: 2,000 a month).

## When something breaks

1. **Site down or broken after a deploy:** GitHub → Actions → **Rollback** → Run workflow (leave the
   version empty for the previous one). Takes under a minute.
2. **Error 1027 (quota):** wait for 00:00 UTC (5:30 AM IST), or upgrade to Workers Paid (instant).
3. **See errors:** Cloudflare dashboard → Workers & Pages → manas-ji-maharaj → Logs.
4. **Enquiries not arriving:** /admin lists every saved enquiry; Neon console → booking_requests.
5. **Uptime:** `.github/workflows/uptime.yml` checks the site every 3 hours once merged to `main`.

## Security checklist (owner actions)

- **Admin password:** 16+ characters, random, stored in a password manager. Change it if anyone
  leaves the office team; that also signs everyone out.
- **At launch, protect /admin with Cloudflare Access** (Zero Trust, free up to 50 users): office staff
  log in with an email one-time code *before* the password page is even shown.
- **Cloudflare API token:** limit it to this account and to Workers Scripts:Edit + Turnstile:Edit
  (+ Workers Routes/Zone for the domain at launch), and set an expiry with a calendar reminder.
- **Sanity "Website" token:** no longer used by the site; revoke it in sanity.io/manage → API → Tokens.
- **GitHub:** 2FA on the account; branch protection on `main` (require the deploy checks).
- **Neon / Sanity / Cloudflare / GitHub accounts:** 2FA on all of them.
- **At launch:** Always Use HTTPS, Bot Fight Mode, one WAF rate-limit rule (see above).

## Secrets (never commit)

Worker secrets: `DATABASE_URL`, `ADMIN_PASSWORD`, `TURNSTILE_SECRET_KEY`, `SANITY_WRITE_TOKEN`,
`TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`. Repo secrets: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`,
`YOUTUBE_API_KEY`, `SANITY_READ_TOKEN`.
