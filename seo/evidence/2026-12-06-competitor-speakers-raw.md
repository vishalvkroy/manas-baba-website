# Competitor research: Katha speakers' websites (for Bal Vyas Manas Ji Maharaj)

Research date: 2026-12-06. Research only; no forms were submitted and nobody was contacted.

## Method and caveats (read first)

- **Tools:** WebSearch (US-only index, which surfaces few Indian regional sites) and WebFetch (it turns pages into markdown and summarises them with a small model).
- **Raw HTML was not available.** Direct `curl` was blocked by the sandbox proxy (HTTP 403 on CONNECT). So **JSON-LD could not be inspected reliably**. Where this report says "JSON-LD: not visible", WebFetch did not report any. That is weak evidence of absence (confidence: low), because the conversion may drop `<script>` blocks.
- **Stored copies:** some fetches came from WebFetch's cache. Where the tool gave a retrieval date, it is noted. Everything else is a live fetch dated 2026-12-06.
- **YouTube subscriber counts:** YouTube's own pages did not show counts. The figures below come from **vidIQ public stats pages** (third party) that I actually fetched, with the "last updated" date each page showed. They are third-party estimates, not YouTube's own display (confidence: medium).
- **Not measured:** traffic, backlinks and rankings. They are unavailable everywhere in this report.
- **Labels:** "Live fetch" means WebFetch of the page. "Search" means a WebSearch result title or URL only.
- **Inconsistencies:** WebFetch sometimes reported inconsistencies in links (mailto/tel). These are reported as observed but should be re-checked by hand (confidence: medium).

---

## Summary table

| # | Personality | Group | Official site (verified?) | Events/schedule | Booking method | Languages | YouTube subs (source, date) |
|---|---|---|---|---|---|---|---|
| 1 | Devi Anjali Ji | A (direct) | devianjaliji.com (self-described official; medium) | 3 event cards on homepage (date, time, venue) | Form (Event Type: Home/Temple/Public) + phone + WhatsApp with prefilled text + email | Hindi+English mixed on one URL | unavailable (vidIQ fetch failed) |
| 2 | Acharya Kaushik Ji Maharaj | A (mid-size) | acharyakaushikjimaharaj.com (meta says "Official website"; high) | Upcoming Events list, per-event detail pages, map embed | Contact form + phone + WhatsApp + email | Hindi body, English nav, no switcher | 2.24M (vidIQ, 2026-12-06) |
| 3 | Jagadguru Swami Hariprapannacharya Ji | A | jagadguruhariprapannacharyaji.com (canonical; also served on celousstore.in; medium/low) | unavailable | unavailable (body not rendered) | hi/en meta | unavailable |
| 4 | Premdoot Ved Vyas Ji Maharaj (Deoria, UP) | A (local, near Bihar) | vedvyasji.org (author meta; medium) | Weekly Sat/Sun sittings in text; no katha calendar | Phone/WhatsApp only | Hindi+English | unavailable |
| 5 | Shri Hari Madhav Shastri (Ujjain) | A (local) | kathavachakpandit.com (template site; low) | none | Phone + WhatsApp; "Book Now" leads to contact | English | unavailable |
| 6 | Gaurav Krishna Goswami | A/B | gauravkrishnag.com (cited as official by mandirtimings; site content stale to 2020; low) | Old tour list (2016–2020) | none on site; agent page lists phones | English | unavailable |
| 7 | Jaya Kishori | B | iamjayakishori.com (title "Official Website"; high) | No dated calendar; katha *formats* as product pages | Dedicated booking form + phone + email | English only | 3.91M @Iamjayakishori (vidIQ, 2026-12-05) |
| 8 | Aniruddhacharya Ji | B | aniruddhacharya.com (Hindi) + en.aniruddhacharya.com (English) (listed on Wikipedia infobox; high) | Hindi homepage list of ~14 dated programmes | /booking form + 4 booking phones + WhatsApp | **Separate hi / en subdomain** | 16.6M @aniruddhacharyaji (vidIQ, 2026-11-21) |
| 9 | Devkinandan Thakur Ji | B | vssct.com (trust site about him; high) | Text ticker + "Upcoming Events" section | Phone; paid yatra registrations (Cashfree) | Hindi-first + some English | 5.72M (vidIQ, 2026-12-05) |
| 10 | Morari Bapu | B | chitrakutdhamtalgajarda.org (title "Moraribapu Official Website"; high) | Dedicated Upcoming Ram Kathas page + per-katha pages + full archive | Enquiries page only (no katha booking) | English UI | 976K Chitrakutdham Talgajarda (vidIQ, 2026-12-06) |
| 11 | Devi Chitralekha Ji | B | chitralekhaji.com + worldsankirtan.org (trust) (high) | Banner text (worldsankirtan); Events page | Phone, email, contact page; no form seen | Hindi+English on same page | 4.69M @chitralekhaji (vidIQ, 2026-12-05) |
| 12 | Indresh Upadhyay Ji | B | bhaktipaths.com ("Official Channel of Pujya Acharya Indresh Upadhyay Ji"; medium) | Event cards with no dates | No form or contact seen ("Register Now" links to #) | Hindi+English | 1.87M @BhaktiPath (vidIQ, 2026-12-06) |
| 13 | Dhirendra Krishna Shastri (Bageshwar Dham) | B | bageshwardham.co.in (Wikipedia infobox; high) | unavailable (JS-only app) | unavailable | unavailable | unavailable |

Not covered, because no official site was verified: Pundrik Goswami (pundrikgoswami.com and pundrikgoswamiji.com both failed to fetch), Pradeep Mishra (no official site found in search), Rajan Ji, Prembhushan Ji and Hita Ambrish (BhaktiBharat profiles list no site).

---

## A. Direct competitors

### 1. Devi Anjali Ji (Devi Gausuta Anjali Ji), Delhi, Ram/Bhagwat Katha
- **URL:** https://devianjaliji.com/ (live fetch, 2026-12-06). Self-described as official (the footer reads "© 2026 Devi Anjali Ji"). Confidence: medium.
- **Search visibility:** it appeared in searches for "hire katha vachak / book katha vachak" and "ram katha vachak Bihar … book ram katha" (search). It is the only individual young vachak site that surfaced for booking-intent queries.
- **Homepage title:** "Devi Anjali Ji | Famous Katha Vachak in India". The og:title is "Book Shri Ram Katha Today – By Devi Anjali Jii" (typo). Canonical: https://devianjaliji.com/ (high).
- **Meta description:** Hinglish text, "Devi Anjali Ji Ram Katha aur Bhagwat Katha ki prachin shiksha deti hain…" (high).
- **Biography:** a short About block (born 14 Dec 1996, Delhi) with "Read More". There are no credentials or lineage detail (high).
- **Events:** 3 homepage cards, each with image, title, dates, time, venue and "View More" (which goes to the booking page, not an event page). Examples: Ram Katha, Sikar, 19–21 Jul 2026; Bhagwat Katha, Vrindavan, 19–21 Aug 2026. All three are past dates as of 2026-12-06, so the schedule is stale (high).
- **Booking:** a "Send Request" form with an Event Type selector (Home / Temple / Public Event), plus phone +91 9218302847, a WhatsApp wa.me link with prefilled text "Hello I want to book Ram Katha", and email. The phone and WhatsApp numbers differ (high).
- **SEO landing pages:** /ram-katha-booking, /events-katha, /hire-vachak; an FAQ; /blogs (no posts seen) (high).
- **Languages:** Hindi and English mixed on one URL; no hreflang seen (medium).
- **Social:** YouTube @devianjaliji_official and @DeviGausuta, Instagram devianjaliji_official, Facebook devianjalijiofficial, X anjali91044.
- **Subscribers:** unavailable (both the YouTube and vidIQ fetches failed).
- **JSON-LD:** not visible (low).
- **Strengths:** clear booking intent in title, nav and service pages; WhatsApp with prefilled message; event-type segmentation; testimonials.
- **Weaknesses:** stale events; "View More" goes to booking rather than event detail; inconsistent numbers; generic "Famous Katha Vachak in India" title; typo in og:title.
- **Opportunity for us:** keep events current (auto-hide past events or move them to an archive) and give each event its own page.

### 2. Acharya Shri Kaushik Ji Maharaj, Vrindavan (Tulsivan Ashram)
- **URL:** https://acharyakaushikjimaharaj.com/ (live fetch). The meta description begins "Official website of Acharya Kaushik Ji Maharaj…" (high).
- **Title:** "Acharya Kaushik Ji Maharaj | Spiritual Guru & Sanatan Dharma" (high).
- **Meta issues:** og:url and twitter:image contain title text instead of URLs; og:image uses a relative `~/public/...` path (medium, per WebFetch).
- **Nav:** Home, About us, Donation, Gallery, Videos, Upcoming Events, Seva Activities, Blog, VJMSSCT, Dignitary Visits.
- **Biography:** long Hindi narrative with About / Mission / Vision tabs (born 26 Mar 1974, Agra district) (high).
- **Events:** a homepage list with a day/month badge and title linking to /EventDetail/{id}, plus "सभी देखें" (See all), a Feature Event block and a Google Maps embed. Examples: Shri Ram Katha, Chitrakoot (20 Dec 2026); Shiv Mahapuran, Vrindavan (30 Dec 2026–7 Jan 2027); Gau Mahotsav (21 Feb 2027) (high).
- **Booking:** a generic contact form (First/Last Name, Email, Phone, Message, all required). Phone +91 7533811399 plus two more numbers; WhatsApp wa.me/7533811399 with prefilled text "Hi Qiscus" (a vendor default left in place); email tulsivanashram@gmail.com. There is no katha-specific booking form (high).
- **Other:** donations with 80G and an e-mandate form; an app-download section; Blog at /Home/Blog (no posts seen).
- **Social:** facebook.com/officialkaushikjimaharaj, instagram.com/officialkaushikjimaharaj, YouTube channel UCFTqRmkcr_q61jMhEQZ0zjQ, X @AcharyaKaushikG.
- **YouTube:** "Acharya Shri Kaushik Ji Maharaj" (@acharyashrikaushikjimaharaj), **2.24M**, vidIQ, last updated 2026-12-06. Source: https://vidiq.com/youtube-stats/channel/@AcharyaShriKaushikJiMaharaj/ (medium).
- **Fan or aggregator outranking:** for "Kaushik Ji Maharaj katha schedule", search surfaced **mandirtimings.com** (third party, byline "Satish Chandra", dated 23 Apr 2025, no affiliation disclaimer) rather than the official site (search + live fetch).
- **Strengths:** real per-event URLs, map embed, Hindi-first biography.
- **Weaknesses:** broken OG tags; leftover vendor default in WhatsApp text; no katha-specific enquiry fields (date, place, katha type).

### 3. Jagadguru Swami Hariprapannacharya Ji, Handiya, Prayagraj (UP)
- **URL:** https://jagadguruhariprapannacharyaji.com/ (canonical). The same metadata is served at https://celousstore.in/ (live fetch). Ownership is not confirmed (medium/low).
- **Meta title:** "Best Katha Vachak in Uttar Pradesh | Swami Hariprapannacharya Ji | Shrimad Bhagvat Katha" (high).
- **Meta description:** "Book the best Katha Vachak in India & Uttar Pradesh - Jagadguru Swami Hariprapannacharya Ji. Expert in Shrimad Bhagvat Katha, Ram Katha, Shiv Mahapuran, Sundarkand…" Also mentions serving cities in UP, MP and Rajasthan (high).
- **Keywords meta:** targets city phrases ("Katha Booking Lucknow / Varanasi / Prayagraj / Ayodhya", Vrindavan, Mathura). This is the closest analogue to a regional, UP-focused SEO play. Geo meta: Handiya, Prayagraj (medium).
- **Body, nav, booking, events:** unavailable. WebFetch received only the metadata, which suggests a client-rendered site (a crawlability risk) (low).
- **Search visibility:** surfaced for "hire/book katha vachak" (search).
- **Opportunity:** the competitor's city intent stays in meta keywords (ignored by Google), with no visible city landing pages. Real Bihar and UP city pages, server-rendered with Next.js, would beat this.

### 4. Premdoot Ved Vyas Ji Maharaj, Deoria/Kushinagar (east UP, bordering Bihar)
- **URL:** https://www.vedvyasji.org/aboutus.html (live fetch). The author meta is the Maharaj; the site does not say "official" (medium).
- **Title:** "Premdoot Ved Vyas Ji Maharaj Bhagwat Katha Vachak | Astrologer in India" (high).
- **Meta description:** "Jyotish Deoria Kushinagar Vedavyasji Maharaj Yoga Mantra Research Center…" (high).
- **Positioning:** katha mixed with astrology, mantra sadhana and paid online counselling.
- **Events:** only weekly sittings in Deoria, Sat/Sun 7–10 AM; no katha calendar.
- **Booking:** phone and WhatsApp (+91-9554368275); no form; nav is only Home, Aboutus, Contactus.
- **Social links:** none on the page. **Subscribers:** unavailable. **JSON-LD:** not visible (low).
- **Relevance:** geographically the closest competitor found. It shows the regional baseline is very thin, so a modern bilingual site would stand out.

### 5. Shri Hari Madhav Shastri, Ujjain (MP)
- **URL:** https://www.kathavachakpandit.com/ (live fetch). It reads like an individual's site built on a vendor template (footer "TradeWire Media Solution LLP"), with a placeholder email "info@yourdomail.com" (low/medium).
- **Title:** a comma-separated stuffing of about 40 keyword phrases ("katha vachak pandit in ujjain, bhagwat katha path pandit in ujjain, …") (high).
- **Meta description:** "Shri Hari Madhav shastri is the best pandit in ujjain , M.P for katha" (high).
- **Services:** dropdown with 12 service pages (Bhagwat, Ram Katha, Nani Bai ko Mayro, Narmada Puran, Shiv Puran, various pujas).
- **Booking:** "BOOK NOW" goes to the contact page; phones 09754110525 / 08305035925; WhatsApp wa.me/9754110525; several CTAs point to "#".
- **YouTube:** @panditshriharimadhavjimaha6546. **Subscribers:** unavailable.
- **Lesson:** keyword stuffing and template placeholders are common at this tier. Per-service pages (one per katha type) are the useful pattern to copy, done cleanly.

### 6. Gaurav Krishna Goswami, Vrindavan (Bhagwat Mission)
- **URL:** https://gauravkrishnag.com, named as "Official Website" by mandirtimings.com, which also cites www.bhagwatmission.org. A WebFetch stored copy (retrieval date unknown) showed only a tour schedule from 2016 to Feb 2020 with duplicates; no title, meta or booking was visible (low).
- **Third-party outranking:** search for "Gaurav Krishna Goswami official website katha schedule" returned **mandirtimings.com** ("Gaurav Krishna Goswami Bhagwat Katha Schedule 2025: Upcoming Program List", published and modified 15 Apr 2025) and **bhaktidarshan.com**, but no official site (search + live fetch).
- **YouTube:** mandirtimings lists @VrajRasProductions. **Subscribers:** unavailable.

### Unofficial booking agents and aggregators seen in search (booking-intent queries)
All of these are from search results (a live fetch is noted where done). Rankings are not measured; they are simply what the US-only search tool returned near the top.
- **IndiaMART** listings ranked heavily for "Bal Vyas Bhagwat Katha official website booking" and the Hindi query "बाल व्यास कथावाचक भागवत कथा बुकिंग वेबसाइट": m.indiamart.com/mac-retails, m.indiamart.com/tirthbazaar, /impcat/bhagwat-katha-service.html; product pages such as "Bhagwat Katha Vachak In Vrindavan at ₹ 21000/day in Agra", "katha vachak name list at ₹ 21000/day in Varanasi", "best katha vachak in india at ₹ 15000/day" (search; high that they appear).
- **shrikripa.co.in:** a Vrindavan agency (live fetch). Title "Home - Shreemad Bhagwat Katha"; booking form at /Home/Booking; AI chat widget; social icons are placeholders.
- **dharmikbharatyatra.com** ("Book Bhagwat Katha in Varanasi"), **99pandit.com**, **panditjionway.com**, **diyabati.com**, **chardhamtour.in** (Bhagwat Katha in Haridwar, Badrinath and others), **hire4event.com/artist/bharatsharma-vyas** (search).
- **mandirtimings.com:** schedule pages for Jaya Kishori, Devi Chitralekha, Kaushik Ji and Gaurav Krishna Goswami. They capture "<name> katha schedule / upcoming events" queries, often with outdated data (search + live fetch).
- **bhaktipath.info:** a devotee-made site for Indresh Upadhyay Ji that states "This is NOT the official BhaktiPath website" and points to bhaktipaths.com. It surfaced for "upcoming katha" queries ahead of the official site (search + live fetch).
- **BhaktiBharat, wikibio.in, starsunfolded, bhaktidarshan.com:** biography aggregators that dominate name searches, often with no link to the official site (search; BhaktiBharat profiles of Devkinandan, Pundrik, Rajan Ji, Prembhushan, Chitralekha and Hita Ambrish live-fetched and confirmed to list no official site).
- **Name-collision insight:** the search `"Bal Vyas Manas" OR "बाल व्यास मानस"` returned only Morari Bapu's "Manas <X>" katha booklets (chitrakutdhamtalgajarda.org). Morari Bapu names every Ram Katha "Manas …", so the brand term "Manas" is crowded. The site should consistently use the full entity name "Bal Vyas Manas Ji Maharaj" plus a disambiguator such as "Bhagwat Katha, Bihar" (search; high that this was observed).
- **Similar name:** a YouTube channel "Bal Vyas Pandit Vedant Ji" (@BalVyasPanditVedantJi) and a Facebook page "Bal vyas Pooja Pathak Bhagwatacharya" also compete for "Bal Vyas" queries (search).

---

## B. Aspirational benchmarks

### 7. Jaya Kishori
- **URL:** https://iamjayakishori.com/ (live fetch). Title "Jaya Kishori – Official Website" (high).
- **Meta description:** unavailable. **JSON-LD:** not visible (low).
- **Nav:** Home, Bio, Collective (Katha: Bhakt Charitra, Nani Bai Ka Mayra, Ram Katha, Srimad Bhagwat Katha; Motivation; Music; Books), Initiatives, Gallery, YouTube, **Bookings** button.
- **Events:** no dated public calendar. Each katha is a **product-style format page** (e.g. /katha/srimad-bhagwat-katha-7-days/, title "Srimad Bhagwat Katha (7 Days) – Jaya Kishori – Official Website") with "Book Event" and "Book Now" buttons going to /bookings/#book. Dated news lives in a Press Room (high).
- **Booking form (/bookings/):** Full Name, Email, Phone (all optional); City* ("city / town / village"); Tentative Date*; Event Type* (Bhakt Charitra 1 Day, Nani Bai Ka Mayra 3 Days, Ram Katha 3 Days, Srimad Bhagwat 7 Days, Motivational Talk, Podcast Session); Message (optional). Also phone +91 84204 02163 and bookings@ email. No WhatsApp (high).
- **Bugs observed:** the displayed email's mailto points to support@example.com, and the tel: link differs from the displayed number (medium; re-verify).
- **Languages:** English only; no Hindi version seen (medium).
- **Social proof:** "12M+ followers", "10,000+ live spiritual sessions", "500+ Katha sessions" (site claims, verbatim).
- **Social:** facebook.com/iamjayakishori, instagram.com/iamjayakishori, x.com/iamjayakishori, YouTube @Iamjayakishori, @JayaKishoriMotivation, @UnityRecordsIndia, @JKProductionsIndia.
- **YouTube:** "Iamjayakishori", **3.91M**, vidIQ, last updated 2026-12-05 (medium).
- **Search:** name searches surface wikibio, starsunfolded and BhaktiBharat alongside the official site; mandirtimings ranks for "upcoming events / show booking price".
- **Pattern to copy:** katha-format pages tied to the Event Type dropdown in a short form, and "City / town / village" wording that suits rural Bihar hosts.
- **Gap:** no Hindi site and no public calendar.

### 8. Aniruddhacharya Ji Maharaj (Gauri Gopal Ashram, Vrindavan)
- **URLs:** https://www.aniruddhacharya.com/ (Hindi, `og:locale hi_IN`) and https://en.aniruddhacharya.com/ (English), with an "English" switcher link. Wikipedia infobox lists aniruddhacharya.com (high).
- **Hindi homepage title:** "पूज्य श्री अनिरुद्धाचार्य जी महाराज - आध्यात्मिक नेता, सामाजिक कार्यकर्ता"; Hindi meta description (high).
- **Nav (Hindi):** होम, दान करें, फ़ोटो गैलरी, हमारे बारे में, हमारी सेवाएं, दर्शन (ब्लॉग, समाचार/पॉडकास्ट), संपर्क करें, **बुकिंग करें**, English.
- **Events:** the Hindi homepage lists about 14 dated "कार्यक्रम" (programmes), e.g. 30-11-2026 to 06-12-2026 in Gwalior (MP), and 18-12-2026 to 24-12-2026 in Vrindavan. Some entries have no location (high).
- **Booking:** /booking form (Name, Email, Mobile, Location, Proposed Date, Message). Title "Katha Booking | Bhagwat Katha | Ram Katha Booking". The fee "depends on the type and location of the event". There are 4 dedicated "कथा बुकिंग" (katha booking) phone numbers plus customer-care lines; the English page gives a WhatsApp number for booking (high).
- **SEO landing pages (English subdomain):** /bhagwat-katha-vachak, titled "Bhagwat Katha Vachak in Australia & Canada | Book Now", with a meta description offering 3/5/7-day formats and "Check dates now". There is also /ram-katha-vachak. **This is the clearest example of keyword landing pages for "katha vachak" plus geography.** These pages ranked in several of my booking-intent searches, including the Hindi "बाल व्यास" query (search + live fetch, high).
- **Blog:** /blog (Hindi and English), e.g. "How to Organise a 7-Day Bhagwat Katha at Home: A Family Guide" and "भगवद् गीता पढ़ने के 8 कारण". These are host-intent articles.
- **Social:** facebook.com/Aniruddhacharyajimaharaj, instagram.com/anirudddhacharyajimaharaj, twitter.com/shrianiruddhaji, YouTube youtube.com/c/GauriGopalTv.
- **YouTube:** "Aniruddhacharya ji" (@aniruddhacharyaji), **16.6M**, vidIQ "as of 2026-11-21" (stored copy fetched 2026-11-22) (medium). Wikipedia says "over 10 million", citing vidIQ.
- **JSON-LD:** not visible (low). **Weakness:** the English subdomain is not a translation of the Hindi one (different content and emphasis); several emails appear across pages.
- **Best overall template for us:** Hindi-first root, English as a separate URL, a dedicated booking page, host-education blog posts, and katha-type landing pages.

### 9. Devkinandan Thakur Ji (Vishwa Shanti Sewa Charitable Trust)
- **URL:** https://www.vssct.com/ (live fetch). Title "Vishva Shanti Seva Charitable Trust"; locale hi_IN (high). No personal-brand domain was found; search for his official website returned only news and BhaktiBharat.
- **Nav:** Home, About Us (incl. Devkinandan Thakur Ji), Gallery, Sanatan Dharma Sansad, **Schedule (Events, Darshan, News)**, Donate Now, phone in header.
- **Events:** a pipe-separated text ticker plus an "Upcoming Events" section, e.g. Jaipur 15–21 Dec 2026, Mumbai 24–31 Dec 2026, Bengaluru 2–8 Jan 2027, Jagdishpur (Amethi, UP) 10–16 Jan 2027 (high).
- **Booking:** enquiry phones; no katha-booking form. Paid Braj Yatra registrations via Cashfree (₹15,000–₹71,000 tiers); donations ₹1,100–₹7,51,000 (high).
- **Social:** facebook.com/shridevkinandanthakurjivssct, x.com/DN_Thakur_Ji, YouTube @DevkinandanThakurJiMaharaj, instagram.com/shridevkinandanthakurjimaharaj.
- **YouTube:** "Shri Devkinandan Thakur Ji", **5.72M**, vidIQ, last updated 2026-12-05 (medium).
- **Gap:** a trust brand rather than a personal brand, so name searches go to news and aggregators.

### 10. Morari Bapu (Chitrakutdham Talgajarda)
- **URL:** https://chitrakutdhamtalgajarda.org/ (live fetch of /kathas/upcoming, stored copy 2026-12-06). Title "Upcoming Kathas | Moraribapu Official Website"; **meta description empty**; canonical set (high).
- **Event model (best in class for discovery):** a dedicated Upcoming page listing katha number, place, date range and "More Details". **Each katha has its own URL** (/katha/supa-navsari-gujarat/, /katha/rajkot-gujarat/ …) plus a full archive (/kathas/), booklets, translations, a chaupai glossary and PDFs. These per-katha pages dominate search results for many katha queries, including competitors' names in my searches (search, high).
- **Bugs:** the upcoming list is not in date order (987, 989, 990, 988) (high).
- **Booking:** none (Bapu is not "booked"). Only an Enquiries page.
- **Languages:** English UI; no switcher seen (medium).
- **Social:** Facebook ChitrakutdhamTalgajardaMorariBapu, Twitter @MorariBapu_, Instagram chitrakutdhamtalgajarda, YouTube UCnePvOdQ-uBSWSIgRoG55gA, Telegram, Android and iOS apps. The page states "There is NO official Facebook, Twitter, Instagram, WhatsApp… of Morari Bapu" while linking to those accounts (high).
- **YouTube:** "Chitrakutdham Talgajarda", **976K**, vidIQ, 2026-12-06 (medium).
- **Lesson:** a permanent page per katha (upcoming, then archived with video, photos and a summary) builds a long-tail search footprint over time.

### 11. Devi Chitralekha Ji
- **URLs:** https://www.chitralekhaji.com/ (personal; "Powered by Hariprem Films") and https://www.worldsankirtan.org/ (trust) (live fetch, high).
- **chitralekhaji.com:** title "Home | Devi Chitralekhaji"; meta mentions World Sankirtan. "Upcoming Events" heading but no events on the homepage; "recent post" links are placeholders (#); contact by email and postal address.
- **worldsankirtan.org/shrimad-bhagwat-katha-by-chitralekhaji:** title "Shrimad Bhagwat Katha Puran / Mahapuran by Devi Chitralekha Ji | World Sankirtan Tour Trust"; meta, OG and Twitter tags present. Upcoming event shown as a single text banner ("Shrimad Bhagwat Katha - Goverdhan, UP: 25-12-2026 To 31-12-2026, 3:00 pm To 6:30 pm"). Phone +91-9991771111; email obfuscated; Hindi then English on the same page; Blog at /blog.
- **Social:** Instagram, YouTube and Facebook /Chitralekhaji; Twitter @devichitraji; separate Sankirtan Yatra and Gau Seva Dham accounts; a fan page is linked from the official site.
- **YouTube:** "Devi Chitralekhaji", **4.69M**, vidIQ, 2026-12-05 (medium).
- **Weakness:** two domains split authority; placeholder links; no booking form. Wikipedia lists no official website, and mandirtimings ranks for "upcoming events".

### 12. Indresh Upadhyay Ji (BhaktiPath)
- **URL:** https://bhaktipaths.com/ (live fetch). It calls itself "the Official Channel of Pujya Acharya Indresh Upadhyay Ji". Title "Bhaktipath"; **meta description empty** (medium).
- **Nav:** Home, About us, Schedule, Audio, Video. Events are image cards with **no dates visible**; "Register Now" links to "#"; no contact details on the homepage.
- **Social:** facebook.com/indreshjiofficial, YouTube @BhaktiPath, instagram.com/bhaktipath.
- **YouTube:** "BhaktiPath" (@bhaktipath), **1.87M**, vidIQ, 2026-12-06 (medium).
- **Fan site that surfaces in search:** bhaktipath.info (self-declared unofficial), with a better title ("BhaktiPath — Pujya Shri Indresh Upadhyay Ji") and contact info for katha bookings. It appeared in search where the official site did not.
- **Lesson:** a weak official title and meta let fan sites and news sites own the name query.

### 13. Dhirendra Krishna Shastri (Bageshwar Dham)
- **URL:** https://bageshwardham.co.in/ (Wikipedia infobox) (high). Title "Bageshwer Dham"; meta "Bageshwer Dham - A place of spiritual significance and divine blessings." The body shows only "You need to enable JavaScript to run this app" (live fetch).
- **Lesson:** a client-side-only app gives crawlers and AI answer engines no content. Name searches are dominated by Wikipedia, wikibio and news.
- **YouTube:** unavailable (not fetched).

---

## Cross-cutting findings and gaps (opportunities for Bal Vyas Manas Ji Maharaj)

1. **Hindi-first with a real English alternate is rare.** Only Aniruddhacharya runs separate Hindi and English URLs, and even there the content is not parallel. Most sites mix both languages on one URL with no hreflang. A Next.js site with `/` (hi) and `/en`, proper hreflang and translated metadata would be ahead of every competitor sampled.
2. **Schedules are weak almost everywhere.** They are stale (Devi Anjali, Gaurav Krishna, mandirtimings), undated cards (BhaktiPath), text tickers or banners (VSSCT, World Sankirtan), or out of order (Morari Bapu). Only Kaushik Ji and Morari Bapu have per-event URLs. Opportunity: a permanent page per katha (date, venue, city, map, live link, later archived with photos and video), auto-sorted upcoming and past lists, and Event JSON-LD.
3. **Structured data:** no JSON-LD was observed on any site (low confidence because of tool limits; worth verifying with Google's Rich Results Test). Event and Person/Organization schema is likely an open niche.
4. **Booking UX benchmark:** Jaya Kishori's short form (City / town / village*, Tentative date*, Event type dropdown tied to katha formats), plus Devi Anjali's prefilled WhatsApp link, plus Aniruddhacharya's dedicated /booking page with a fee FAQ. Nobody sampled offers both a structured form and WhatsApp handoff without broken links.
5. **SEO landing pages:** Aniruddhacharya (/bhagwat-katha-vachak, /ram-katha-vachak) and Devi Anjali (/ram-katha-booking, /hire-vachak) target booking-intent keywords. Hariprapannacharya targets UP cities only in meta keywords. No Bihar-focused official vachak site surfaced at all, while IndiaMART, agencies and aggregators fill those results. That is the clearest gap: Hindi pages for "भागवत कथा बुकिंग <Bihar/UP city>" and "बाल व्यास भागवत कथा".
6. **Entity disambiguation:** "Manas" collides with Morari Bapu's katha naming, and "Bal Vyas" is shared with other young vachaks (e.g. Bal Vyas Pandit Vedant Ji). Use the full name consistently in title, H1, schema `name`/`alternateName` and social bios, and link `sameAs` to official social profiles.
7. **Hygiene issues are common among competitors** (empty meta descriptions, placeholder links, template emails, mismatched tel/mailto links, vendor default text in WhatsApp). Simply getting these right is a differentiator.
8. **Host-education content** (Aniruddhacharya's "How to Organise a 7-Day Bhagwat Katha at Home") is the only blog pattern seen that serves booking intent. Opportunities: "भागवत कथा कैसे कराएं", "कथा आयोजन की तैयारी", and "कथा के 7 दिनों का क्रम" (the 7-day sequence).

## Source URLs (all fetched or seen 2026-12-06 unless noted)
- https://devianjaliji.com/
- https://acharyakaushikjimaharaj.com/
- https://www.mandirtimings.com/kaushik-ji-maharaj-katha-schedule/
- https://www.mandirtimings.com/gaurav-krishna-goswami-bhagwat-katha-schedule/
- https://gauravkrishnag.com (stored copy, date unknown)
- https://celousstore.in/ and https://jagadguruhariprapannacharyaji.com/
- https://www.vedvyasji.org/aboutus.html
- https://www.kathavachakpandit.com/
- https://www.shrikripa.co.in/
- https://iamjayakishori.com/, /bookings/, /katha/srimad-bhagwat-katha-7-days/
- https://www.aniruddhacharya.com/, https://en.aniruddhacharya.com/bhagwat-katha-vachak, https://en.aniruddhacharya.com/booking
- https://en.wikipedia.org/wiki/Aniruddhacharya (stored 2026-11-23), https://en.wikipedia.org/wiki/Dhirendra_Krishna_Shastri (stored 2026-11-30), https://en.wikipedia.org/wiki/Devi_Chitralekha (stored 2026-07-25)
- https://www.vssct.com/
- https://chitrakutdhamtalgajarda.org/kathas/upcoming (stored 2026-12-06)
- https://www.chitralekhaji.com/, https://www.worldsankirtan.org/shrimad-bhagwat-katha-by-chitralekhaji
- https://bhaktipaths.com/, https://www.bhaktipath.info/
- https://bageshwardham.co.in/
- vidIQ: https://vidiq.com/youtube-stats/channel/@aniruddhacharyaji/ (as of 2026-11-21), /@DevkinandanThakurJiMaharaj/ (2026-12-05), /@BhaktiPath/ (2026-12-06), /@AcharyaShriKaushikJiMaharaj/ (2026-12-06), /@Iamjayakishori/ (2026-12-05), /@Chitralekhaji/ (2026-12-05), /UCnePvOdQ-uBSWSIgRoG55gA/ (2026-12-06)
- BhaktiBharat profiles (no official links listed): /en/bhakt/shri-devkinandan-thakur, /pundrik-goswami, /rajan-ji, /devi-chitralekha, /prembhushan-ji, /hita-ambrish
- Search-only (not fetched): IndiaMART listings, dharmikbharatyatra.com, 99pandit.com, panditjionway.com, hire4event.com/artist/bharatsharma-vyas, youtube.com/@BalVyasPanditVedantJi, facebook.com/Sadhvipooja
