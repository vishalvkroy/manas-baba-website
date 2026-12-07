# 05 · Information architecture

The current site already has most sections. Changes below are **recommendations awaiting approval**.
Hindi lives at `/…`, English at `/en/…` (one domain, hreflang pairs; see 08).

## Proposed sitemap
```
/                         Home: name, live bar, next katha, booking CTA, latest videos
/about                    Verified biography, guru parampara, official channels list
/katha                    Katha types (Bhagwat, Ram, Shiv) → /katha/<type>
/katha-aayojan      NEW   Book a katha: form, WhatsApp, how booking works, FAQ (cost process, days, rules)
/guide              NEW   Organiser guides hub → /guide/<slug> (samagri, niyam, kalash yatra, pandal checklist)
/events                   Upcoming + past; filters by state/year
/events/<slug>            One page per katha: before (details, map, live link) → after (recap, videos, photos, press)
/events/state/<state>     Only states with real kathas; others noindex
/media                    Videos, Shorts, photos, messages
/teachings[/<slug>]       Reviewed teachings
/press              NEW   Confirmed coverage
/seva, /gau-abhiyan       Seva (real activities only)
/contact
```

## URL and naming rules
- Event slug: `<yyyy>-<mm>-<city>-<katha-type>`, e.g. `2026-12-aurangabad-bhagwat-katha`. Stays forever; never reused.
- Hindi titles first, Hinglish keyword in title and description: "भागवत कथा वाचक | Bal Vyas Manas Ji Maharaj".
- No city page without a real katha (doorway rule).
- Fix the trailing-slash duplicate and the event 404 → 500 bug (01).

## Internal links
- Every event page → booking page + katha type page + state page.
- Every guide → booking page.
- Home → next event, booking, latest recap.
- Footer: official channels (sameAs) and press.

## Schema per template
| Template | Schema |
|---|---|
| Home / About | Person (name, alternateName in Hindi, image, sameAs YouTube etc.), WebSite |
| Event | Event (startDate, location, organizer, eventAttendanceMode mixed when live), VideoObject for recaps |
| Booking | Service + FAQPage (FAQ rich results are limited by Google; still useful for clarity) |
| Guide / Teaching | Article, BreadcrumbList |
| Media | VideoObject |
