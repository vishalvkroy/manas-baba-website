# 12 · Implementation roadmap

Status as of 2026-12-07 (IST). "Done" = built on the preview (noindex) branch, not yet live on manasjimaharaj.com.

## Done on the preview (vishal's go, 6 Dec)
| Item | Where | Notes |
|---|---|---|
| National booking page "भागवत कथा वाचक: कथा आयोजन" | `/katha-aayojan` | Form, phone, WhatsApp, 4-step process, FAQ (FAQPage + Service schema), states served. No prices (brief rule) |
| Organiser guides hub + 5 articles | `/guide`, `/guide/<slug>` | 3 practical guides indexable; 2 religious ones (`kitne din`, `kalash yatra`) **noindex until Maharaj Ji's office approves** (`approved` flag in `src/content/guides.ts`) |
| 30 past kathas from his YouTube live streams, each with its own event page | `src/content/archive.ts` | Place, type and dates (YouTube Data API, actual stream start times), day-wise recordings, Event schema |
| State pages rebuilt | `/events/state/<state>` | Unique intro from real kathas, district links, recordings. States with no katha are noindex and out of the sitemap |
| District landing pages (≥2 real kathas) | `/events/state/<state>/<district>` | Patna, Aurangabad, Jehanabad, Sonbhadra, Mirzapur, Singrauli. ItemList of VideoObject schema |
| Titles use the full name "बाल व्यास मानस जी महाराज" | layout title template | Avoids the "मानस जी महाराज" collision |
| All "book" buttons → booking page; footer links | site-wide | Concentrates booking intent on one URL |
| Sitemap: booking, guides (approved only), active states, districts | `sitemap.ts` | hreflang pairs kept |

## Next (needs client input)
1. Organiser names for the 30 past kathas (dates now come from the YouTube API) to enrich each event page.
2. Maharaj Ji's review of the 2 religious guides → flip `approved: true`.
3. Verified biography + guru parampara → About page; Person schema sameAs (YouTube now known).
4. Add `youtube: https://www.youtube.com/@balvyasmanasji` in Studio settings (enables latest-video feed and sameAs).
5. YouTube channel fixes from 09 (name spelling, website link, playlists, stop borrowed hashtags).

## Technical fixes still open from 01 (approved list order)
LangSwitch `/en/hi/...` links · unknown event slug returns 500 · og:image overridden · `NEXT_PUBLIC_SITE_URL` at launch · trailing-slash duplicate · colour contrast.

## Launch checklist (Search Console)
- Point manasjimaharaj.com to Netlify, remove `NEXT_PUBLIC_NOINDEX`, set `NEXT_PUBLIC_SITE_URL`.
- Verify domain in GSC (DNS TXT), submit `/sitemap.xml`, request indexing for home, `/katha-aayojan`, Bihar and Patna pages.
- Check Rich Results Test on `/katha-aayojan` and one guide.
- After 2–4 weeks: GSC Pages report (no "Duplicate without canonical", no soft 404 on real pages), Performance report for brand + "bhagwat katha vachak" queries.

## Content cadence after launch
Per 06: one guide or recap per week; Shorts from each katha; press note per katha (10).
