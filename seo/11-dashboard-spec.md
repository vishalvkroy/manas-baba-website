# 11 · SEO dashboard specification

All sources are free. No personal data goes to analytics (brief rule).

| Metric | Source | Cadence | Target (first 6 months, to review) |
|---|---|---|---|
| Brand clicks + impressions ("bal vyas manas ji maharaj" variants) | Google Search Console (GSC) | Weekly | Home in position 1 for full name |
| Non-brand clicks by page (booking, guides, events) | GSC | Monthly | Booking page gets impressions for "bhagwat katha vachak" cluster |
| Indexed pages vs sitemap | GSC Pages report | Monthly | No "Crawled – not indexed" on real pages |
| Core Web Vitals | GSC + PageSpeed | Monthly | All "Good" |
| Enquiries (count, source page, state) | Neon booking_requests (no names in dashboard) | Weekly | Trend up |
| WhatsApp clicks | Privacy-friendly event count (Netlify/Cloudflare analytics or Plausible-style, no PII) | Monthly | — |
| YouTube: views, watch time, subscribers, traffic from "external" (website) | YouTube Studio | Monthly | Website appears as a traffic source |
| Mentions/links earned | 10-outreach-tracker.csv | Monthly | 2+ real mentions per katha |

Setup needed after launch: verify manasjimaharaj.com in GSC (DNS TXT via Cloudflare), submit sitemap, link YouTube channel to the site (YouTube Studio → Settings → Channel → Advanced, "associated website").
A simple dashboard can be a Looker Studio report on GSC (free) plus a monthly SQL count from Neon.
