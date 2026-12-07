# SERP observation, platform competitors and web mentions: Bal Vyas Manas Ji Maharaj

Date observed for everything below: **2026-12-06**. Research only: no forms were submitted and no one was contacted.

## Method and limits (read first)

- **SERP data comes from the agent's WebSearch tool, which is US-only. It is NOT a Google India SERP.** The tool returns a set of links, not a guaranteed ranked order, so "position" means the order the tool returned. It is not a Google rank. It shows no ads, map pack, video carousel or People Also Ask. A real google.co.in check (Hindi UI, Bihar/UP location, mobile) is needed before making decisions.
- Pages were read with WebFetch, which summarises a page through a small model. Raw HTML could not be pulled: `curl` to manasbhakti.com was refused by the sandbox proxy (CONNECT 403). **So "structured data" notes come from meta/OG tags the fetcher reported. JSON-LD could not be checked directly.** Treat every "no JSON-LD seen" as *unverified*, not as *absent*.
- No traffic, keyword volume, backlink, ranking or follower data was collected. Wherever such a number would go, it is **unavailable**.
- Labels: **[fetch]** = live WebFetch on 2026-12-06. **[snippet]** = WebSearch result title/URL only. Confidence is H/M/L.

---

## 1. SERP observation (tool results, not Google India)

Site types: OSS = official speaker site, BP = booking platform/marketplace, DIR = directory, NEWS, YT, CONT = content site, ORG = ashram/organisation, REF = reference/wiki, ECOM = e-commerce. **Every row comes from a search result [snippet] unless marked otherwise.**

### "Manas Ji Maharaj"
| # | URL | Type |
|---|---|---|
| 1 | wikipedia.org/wiki/Maharaji | REF (unrelated) |
| 2 | wikipedia.com/wiki/Mehi | REF (unrelated) |
| 3 | wikiwand.com/en/Hans_Rawat | REF (unrelated) |
| 4 | en.wikipedia.org/wiki/Maharaj_Ji | REF (unrelated) |
| 5 | en.citizendium.org/wiki/Hans_Ji_Maharaj | REF (unrelated) |
| 6 | chitrakutdhamtalgajarda.org/…/816_Manas_Mahimna_English.pdf | ORG (Morari Bapu "Manas" katha booklets) |
| 7 | chitrakutdhamtalgajarda.org/…/791_Manas_Mahabir_English.pdf | ORG |
| 8 | slideshare.net/slideshow/manav-dharam | CONT (unrelated) |

**Finding:** none of the results is about the client. The query is dominated by "Maharaj Ji"/Hans Ji wiki pages and by Morari Bapu's "Manas …" katha titles. The entity is unclaimed in this tool. (Conf H for this tool; unknown for Google India.)

### "Bal Vyas Manas Ji Maharaj"
| # | URL | Type |
|---|---|---|
| 1 | chitrakutdhamtalgajarda.org/…/818_Manas_Shree_Devi_English.pdf | ORG |
| 2 | wikipedia.org/wiki/Hariram_Vyas | REF |
| 3 | wiki.privacytools.io/wiki/Govinddev_Giri | REF |
| 4 | brajrasik.org/…/biography-of-shri-hariram-vyas | CONT |
| 5 | librarything.fr/author/maharajshreeswamivya | DIR |
| 6 | chitrakutdhamtalgajarda.org/…/816_Manas_Mahimna_English.pdf | ORG |
| 7 | religionworld.in/?p=30522 | NEWS (devotional) |
| 8 | wikipedia.com/wiki/Kripalu_Maharaj | REF |

**Finding:** the client does not appear in the top results. With quotes and "katha" added (`"Bal Vyas Manas" katha`), the tool did return relevant results: balvyasmanasjimaharaj.websites.co.in and YouTube videos (see section 3).

### "मानस जी महाराज"
| # | URL | Type |
|---|---|---|
| 1 | archive.org/details/shri-ramcharitmanas-gita-press-hindi | REF/publishing (Gita Press scan) |
| 2 | wikipedia.com/wiki/Kripalu_Maharaj | REF |
| 3 | ia801801.us.archive.org/… (Sant Tulsidas text) | REF |
| 4 | wikipedia.org/wiki/Tulsidas | REF |
| 5 | eparlib.sansad.in/…/12953.pdf | Govt doc |
| 6 | en.wikipedia.com/wiki/Tulsidas | REF |
| 7 | wikipedia.org/wiki/Manik_Prabhu | REF |
| 8 | sanskritdocuments.org/…/manas7_i.html | CONT |

**Finding:** "मानस" is read as *Ramcharitmanas*. The Hindi brand name collides with the scripture. `"मानस जी महाराज" कथा` (in quotes) did surface Amar Ujala news and a YouTube live stream (section 3).

### "Bhagwat Katha booking"
| # | URL | Type |
|---|---|---|
| 1 | madanmohanjitemple.com/katha-bhagwat | ORG (temple katha page) |
| 2 | m.indiamart.com/impcat/bhagwat-katha-service.html | BP/marketplace |
| 3 | en.aniruddhacharya.com/bhagwat-katha-vachak | OSS (booking landing page) |
| 4 | chardhamtour.in/bhagvad-katha-in-haridwar.html | BP (travel agency, city page) |
| 5 | chardhamtour.in/bhagwat-katha-at-srinagar-garhwal.html | BP (city page) |
| 6 | m.indiamart.com/tirthbazaar | BP (seller storefront) |
| 7 | zeffy.com/…/ticketing/… | Event ticketing |
| 8 | exoticindiaart.com/…/devi-chitralekha-ji… | ECOM (book) |
| also | iamjayakishori.com/katha/srimad-bhagwat-katha-7-days/; panditjionway.com/?p=4762; blog.yatradham.org; bhaktibharat.com/en/news/…; rudraksha-ratna.com | OSS / BP / CONT |

### "book Bhagwat Katha speaker"
| # | URL | Type |
|---|---|---|
| 1 | m.indiamart.com/tirthbazaar | BP |
| 2 | exoticindiaart.com/…chitralekha… | ECOM |
| 3 | thehitavada.com/…/Shrimad-Bhagwat-Katha-Gyanyagya-from-today.html | NEWS |
| 4 | baps.org/…/Shrimad-Bhagwat-Parayan-307.aspx | ORG (audio) |
| 5 | asset.library.wisc.edu/…pdf | REF |
| 6 | raceroster.com/events/2024/91980/… | Event listing |
| 7 | audible.com/…/episodes/B0F91M3XT1 | Podcast |
| 8 | 99pandit.com/?p=27930 | BP (puja marketplace, editorial listicle) |
| also | en.aniruddhacharya.com/bhagwat-katha-vachak; iamjayakishori.com/?p=1929; sandipani.org/leicester-uk-bhagawat-katha/ | OSS / ORG |

### "भागवत कथा वाचक संपर्क नंबर"
| # | URL | Type |
|---|---|---|
| 1 | bhaktibharat.com/prerak-kahani/ishwar-se-sampark-karne-ka-number | CONT (unrelated intent: a moral story) |
| 2 | m.indiamart.com/mac-retails | BP (seller) |
| 3 | voice.gramvaani.org/vapp/mnews/1128/show/detail/5287399 | Community voice news |
| 4 | m.indiamart.com/impcat/bhagwat-katha-service.html | BP |
| 5 | bhaktibharat.com/about/contact-us | CONT |
| 6 | bhaktibharat.com/bhakt/18 | DIR (bhakt profile) |
| 7 | bhaktibharat.com/bhakt/19 | DIR |
| 8 | bhaktibharat.com/en/news/srikashi-vishwanath-dham… | CONT/NEWS |
| 9 | patrika.com/jabalpur-news/bhagwat-katha-unknown-facts… | NEWS |

### "भागवत कथा कराने के लिए संपर्क"
| # | URL | Type |
|---|---|---|
| 1 | m.indiamart.com/mac-retails | BP |
| 2 | m.indiamart.com/impcat/bhagwat-katha-service.html | BP |
| 3 | m.indiamart.com/tirthbazaar | BP |
| 4 | iskcondesiretree.com/profiles/blogs/… | CONT |
| 5 | worldsankirtan.org/shrimad-bhagwat-katha-by-chitralekhaji | OSS/ORG |
| 6 | patrika.com/jabalpur-news/… | NEWS |
| 7 | bhaktibharat.com/blogs/live-shrimad-bhagwat-katha-sirsaganj-firozabad | CONT (event post) |
| 8 | bhaktibharat.com/amp/about/contact-us | CONT |

**Finding (Hindi booking intent):** in this tool, IndiaMART takes 3 of the top 3 slots and BhaktiBharat appears repeatedly. **No individual young katha vachak's own site appears.** (Conf M: this is a US tool, not google.co.in.)

### "Bhagwat Katha in Patna"
| # | URL | Type |
|---|---|---|
| 1 | prabhatkhabar.com/…/patna-news-phulwari-sharif-ashochak-shrimad-bhagwat-katha… | NEWS (Hindi, Bihar) |
| 2 | prabhatkhabar.com/…/patna-news-explanation-of-dhruva-character… | NEWS |
| 3 | prabhatkhabar.com/…/(amp of #2) | NEWS |
| 4 | sandipani.org/a-young-man-decides-not-to-commit-suicide…patna-katha/ | ORG (Bhaishri) |
| 5 | lokmattimes.com/…/baba-bageshwar-in-bihar… (amp) | NEWS |
| 6 | sandipani.org/bhagavat-katha-in-patan-gujarat-india/ | ORG (wrong city match: Patan) |
| 7 | lokmattimes.com/…/baba-bageshwar-in-bihar… | NEWS |
| 8 | allevents.in/patna | Event directory |
| also | patnapress.com; m.indiamart.com/impcat/bhagwat-katha-service.html; chitrakutdhamtalgajarda.org/katha/manas-nalanda-vishwavidyalay/ | NEWS / BP / ORG |

**Finding:** the results are news-led, with Prabhat Khabar dominant. There is no service/booking landing page for "Bhagwat Katha in Patna" in the top 8. This looks like a gap (Conf M).

### "Bhagwat Katha in Delhi"
| # | URL | Type |
|---|---|---|
| 1 | tribuneindia.com/…/shri-pundrik-goswami-ji-leads-the-bhagwat-katha… | NEWS (PR) |
| 2 | m.indiamart.com/impcat/bhagwat-katha-service.html | BP |
| 3 | tribuneindia.com/… (amp) | NEWS |
| 4 | theprint.in/ani-press-releases/…pundrik-goswami… | NEWS (ANI press release) |
| 5 | theprint.in/india/delhi-police-issues-traffic-advisory-for-bhagwat-katha-in-kartar-nagar/… | NEWS |
| 6 | lokmattimes.com/business/…pundrik-goswami… (amp) | NEWS (PR) |
| 7 | maanmandir.org/category/bhagwat-katha/page/2/ | ORG |
| 8 | archive.siasat.com/…/shrimad-bhagwaat-katha-re-1… | NEWS |

**Finding:** a single paid press release (Pundrik Goswami, syndicated via ANI) holds 4+ of the slots. Syndicated PR is a visible tactic for city plus "Bhagwat Katha" queries.

### "bhagwat katha speaker contact number"
| # | URL | Type |
|---|---|---|
| 1 | voice.gramvaani.org/… | Community news |
| 2 | m.indiamart.com/tirthbazaar | BP |
| 3 | iskcondesiretree.com/… | CONT |
| 4 | m.indiamart.com/mac-retails/astrology-service.html | BP |
| 5 | m.indiamart.com/mac-retails | BP |
| 6 | m.indiamart.com/impcat/bhagwat-katha-service.html | BP |
| 7 | m.indiamart.com/mac-retails/profile.html | BP |
| 8 | purebhakti.com/teachers/…bhagavat-maharaja | ORG |
| also | bhaktibharat.com/en/bhakt/indresh-upadhyay-ji | DIR |

### "Bhagwat Katha in USA"
| # | URL | Type |
|---|---|---|
| 1 | maanmandir.org/?p=912 | ORG |
| 2 | maanmandir.org/recorded-telecast-of-shri-muralika-jis-bhagwat-saptah-in-usa/ | ORG |
| 3 | sandipani.org/?p=6841 | ORG |
| 4 | sandipani.org/shrimad-bhagwat-katha-in-detroit-michigan/ | ORG (event recap) |
| 5 | sandipani.org/shrimad-bhagavat-katha-at-…troit-michigan-usa/ | ORG |
| 6 | sandipani.org/?p=9719 | ORG |
| 7 | asset.library.wisc.edu/…pdf | REF |
| 8 | sandipani.org/pujya-bhaishris-katha-flows-to…greenville-south-carolina-usa/ | ORG |
| also | khabar.com; godivinity.org (Houston); zeffy.com; pluralism.org | NEWS / event |

**Finding:** Sandipani (Bhaishri) dominates through **per-event recap articles named by city** (Detroit, Greenville, Atlanta, New Jersey). Recaps of past kathas abroad rank for "Bhagwat Katha in USA".

### "Bhagwat Katha UK"
| # | URL | Type |
|---|---|---|
| 1 | sandipani.org/leicester-uk-bhagawat-katha/ | ORG (event recap) |
| 2 | hinduismtoday.com/hpi/2005/05/05/…bhagavat-katha-in-english-for-uk/ | NEWS |
| 3 | lokmattimes.com/…/uk-mps-gather-at-shri-pundrik-maharajs-bhagwat-katha… | NEWS (PR) |
| 4 | londonmandir.baps.org/forthcoming-events/sangitmay-bhagwat-parayan-katha/ | ORG (temple event) |
| 5 | sandipani.org/?p=6492 | ORG |
| 6 | easterneye.biz/shrimad-bhagwat-katha-mahotsav/ | NEWS (UK diaspora) |
| 7 | easterneye.biz/?p=75376 | NEWS |
| 8 | freepressjournal.in/…/bhagwat-vijay-yatra…london… | NEWS |
| also | shreehindutemple.net/tag/katha/; asian-voice.com; organiser.org/deccanherald (Morari Bapu & Rishi Sunak) | ORG / NEWS |

**Cross-SERP patterns (tool results, Conf M):**
1. **IndiaMART** is the most frequent booking-intent result in both Hindi and English.
2. Hindi regional news (**Prabhat Khabar** for Bihar, **Amar Ujala** for UP, **Patrika**) owns city and local queries.
3. Established speakers rank with **event recap articles** (Sandipani) and **syndicated PR** (Pundrik Goswami via ANI, Tribune, ThePrint, Lokmat).
4. Only two speaker booking landing pages appeared: **aniruddhacharya.com** and **iamjayakishori.com**.
5. In these results, **Bal Vyas Manas Ji Maharaj ranks for no tested non-brand query**, and his brand queries are crowded out by "Manas" = Ramcharitmanas and Morari Bapu content.

---

## 2. Category C/D/E competitors

All facts are [fetch] on 2026-12-06 unless marked [snippet].

### D1. IndiaMART: Bhagwat Katha Service category. https://m.indiamart.com/impcat/bhagwat-katha-service.html
- **What it offers:** a B2B/B2C marketplace category listing katha vachak "sellers". About 28 distinct listings were visible. [fetch, Conf H]
- **Pricing visible:** mostly per day, from ₹3,000/day (Varanasi) to ₹31,000/day; ₹11,000 and ₹21,000/day were common; one listing at ₹1,11,000/event (Mac Retails, Agra). [fetch, Conf H]
- **Lead capture:** "Call Now", "WhatsApp" and "Get Best Price" buttons on every listing. [fetch, H]
- **Languages:** listings mostly say Hindi, some Sanskrit. The UI is English. [fetch, M]
- **Landing pages:** city filters (Delhi, Mathura, Jaipur, Mumbai, All India, Near Me). Seller storefronts such as /tirthbazaar and /mac-retails also rank by themselves. [fetch + snippet, H]
- **Structured data:** not verified.
- **Strengths:** domain strength (observed through how often it appears, not measured), price transparency, one-tap call/WhatsApp, ratings (e.g. Mac Retails 4★/37 reviews per the page).
- **Weaknesses:** no content depth, commodity listings, no speaker video or bio, trust signals are thin.
- **Opportunity:** a Manas Ji IndiaMART listing could capture leads from these results, but it would sit beside budget sellers. On the official site, a Hindi "भागवत कथा कराने के लिए संपर्क" page beats IndiaMART on trust: video, past-katha proof, a stated format and a clear WhatsApp CTA. **Whether to list on IndiaMART is a business decision.**

### D2. Poojat. https://www.poojat.com/Pujaris-for-Bhagwat-Path
- **Offers:** booking of verified pandits for Bhagwat Path at a home or venue. Samagri and dakshina are included. [fetch, H]
- **Lead capture:** OTP login by phone, account creation, a booking form (city, pandit language, venue, date, time slot, address), a 10% advance payment, "Submit Enquiry", Call Now. [fetch, H]
- **Coverage:** about 39 cities, including Noida, New Delhi, Gurgaon, Mumbai, Varanasi, Haridwar and Ayodhya; about 17 language filters (Hindi, English, Tamil, Bengali, Punjabi, Garhwali…). [fetch, H]
- **Prices:** Noida pandit listings at Rs. 61,000–76,000 all-inclusive. [fetch, H]
- **Content depth:** definition, an 8-step procedure, benefits and 4 FAQs. It does not give the duration or explain the recitation. [fetch, M]
- **Weakness:** every pandit shows exactly 20 reviews, so the reviews may be templated. It is a ritual service, not a katha vachak with a personal brand. Patna/Bihar was not confirmed among the named cities.
- **Opportunity:** a structured enquiry form (dates, city, days, venue type, expected audience) is the right pattern. The site can make that point without asking for payment.

### D3. 99Pandit. https://99pandit.com/?p=27930 (listicle "Top 10 Katha Vachak in India")
- **Offers:** a puja-booking marketplace. This page is an editorial listicle of 10 katha vachaks. [fetch, H; WebFetch noted it was a "stored copy", so the fetch date is uncertain]
- **Lead capture:** "Book Now", "Enquire Now", "100% FREE CALL TO DECIDE DATE(MUHURAT)" and banner puja bookings. It has "Summarize with ChatGPT/Perplexity/Gemini/Claude/Grok" buttons. [fetch, M]
- **Language:** English. **Depth:** about 1,500–1,800 words (fetcher estimate), no FAQ, several typos. **Updated:** "Last Updated: October 6, 2025". [fetch, M]
- **Strength:** listicles capture "famous/best katha vachak" queries.
- **Weakness:** thin, typo-ridden, no Hindi.
- **Opportunity:** being *included* in such listicles is an off-site mention target. A Hindi "about / biography" page with clear entity facts makes inclusion and AI citation easier.

### D4. Panditji On Way. https://panditjionway.com/pandit-for-shrimad-bhagwat-katha/ (found as ?p=4762)
- **Offers:** an informational and booking guide: "Pandit For Shrimad Bhagwat Katha: Cost, Vidhi & Benefits | Book Online". [fetch, H]
- **Pricing content:** estimated ranges: pandit fee ₹15,000–75,000+, overall ₹25,000–1,50,000+. [fetch, H; the figures are the site's own unsourced estimates]
- **Lead capture:** no form on the page. CTAs go to the homepage, plus phone, email, a newsletter and an astrology popup. [fetch, H]
- **Language:** English only. **Depth:** about 1,300 words (fetcher estimate), a cost table and a 9-question FAQ. **Cities** are named in the FAQ (Delhi NCR, Mumbai, Bengaluru, Lucknow, Kolkata…) with no city pages. **Meta:** Article OG tags, published 2025-07-02. [fetch, M]
- **Opportunity:** "cost of Bhagwat Katha" is a researched intent that competitors answer in English only. A Hindi page on "भागवत कथा कराने में क्या लगता है / आयोजन की तैयारी" (preparation and formats, without inventing fees) would be a differentiator.

### D5 / OSS benchmark. Aniruddhacharya Ji (official). https://en.aniruddhacharya.com/bhagwat-katha-vachak
- **Offers:** a booking landing page titled "Bhagwat Katha Vachak in Australia & Canada | Book Now". It covers 1/3/5/7/9-day formats, venue types, host responsibilities, samagri, timing, cities, **12 FAQs and a 10-term glossary**. [fetch, H]
- **Lead capture:** a /booking form, a contact form (name, email, phone, message), multiple phone and WhatsApp numbers, and lead-time guidance (4–8 weeks; 3–6 months for festival periods). [fetch, H]
- **Language:** English on an `en.` subdomain. No hreflang was seen. [fetch, M]
- **Structured data:** OG/Twitter tags, canonical, robots index/follow. JSON-LD was not visible through the fetcher (unverified). The canonical URL does not match the share URL (/services/…-australia-canada). [fetch, M]
- **Strengths:** the deepest booking-intent page found, targeting diaspora intent by country.
- **Weaknesses:** repetitive, no dated events, three email addresses, and the meta description contradicts the formats listed.
- **Opportunity:** this is the template to beat. A Hindi-first page with an English mirror (hreflang), one clear WhatsApp CTA, **dated upcoming/past kathas (Event schema)** and FAQs, scaled down to a young speaker's real facts.

### OSS benchmark. Jaya Kishori (official). https://iamjayakishori.com/katha/srimad-bhagwat-katha-7-days/
- **Offers:** a short page on the 7-day katha with "Book Now" pointing to /bookings/#book, a phone number, a bookings email (the mailto points to a support@example.com placeholder, a bug) and a newsletter. [fetch, H]
- **Navigation:** Bio, Katha types (Bhakt Charitra, Nani Bai Ka Mayra, Ram Katha, Bhagwat), Motivation, Music, Books, Gallery, YouTube, Bookings, Press Room. [fetch, H]
- **Weakness:** English only, thin content, no schedule, an empty "Some Glimpses" section.
- **Opportunity:** the information architecture to copy: one page per katha type, a separate /bookings page and a Press Room. Even a big name has thin pages, so depth is winnable.

### C1. BhaktiBharat. https://www.bhaktibharat.com (Hindi/English devotional portal)
- **Offers:** bhajans, stories, news, live katha blog posts and a **"Bhaktmal" directory of saints/speakers**. Example: /en/bhakt/indresh-upadhyay-ji shows name (EN+HI), guru, aradhya, birth date and place, languages and a short bio. [fetch, H]
- **Lead capture:** none for speakers. Engagement only (favourites, WhatsApp channel follow, YouTube, the **Android app is promoted heavily**). [fetch, H]
- **Language:** Hindi and English with a "हिन्दी में पढ़ें" switch. The bios are parallel, not literal translations. [fetch, H]
- **Live katha posts:** e.g. /blogs/live-shrimad-bhagwat-katha-sirsaganj-firozabad: speaker, venue, dates, time, broadcaster (Sanskar), embedded YouTube, per-day posts. Event schema was not visible (unverified). [fetch, M]
- **Strengths:** appears for Hindi "संपर्क" queries and katha-event queries. A bilingual entity profile.
- **Weaknesses:** no booking, thin profiles, many weak-intent matches (e.g. a story titled "ईश्वर से संपर्क करने का नंबर").
- **Opportunity:** (a) a Bhaktmal profile for Bal Vyas Manas Ji Maharaj would be a citation/entity signal. Check their submission process via the contact page; **no contact was made**. (b) Copy the live-katha day-by-day post format on the official site, adding Event + VideoObject schema.

### C2 / E. Hindi regional news: Prabhat Khabar (Bihar/Jharkhand) and Amar Ujala (UP)
- **What:** local news articles on each katha: day-wise prasang, speaker quotes, locality. Seen for Patna, Bhagalpur, Madhepura and Supaul (Prabhat Khabar) and Sant Kabir Nagar, Kushinagar and Varanasi (Amar Ujala). [snippet, H for existence; prabhatkhabar.com pages could not be fetched (client_error), Amar Ujala pages fetched OK]
- **Lead capture:** none. These are earned media.
- **Strength:** they own "Bhagwat Katha in <Bihar city>" results in the tool, and they have already covered "मानस जी महाराज" (section 3).
- **Opportunity:** a **press/"मीडिया में" page** on the official site linking every news mention (with dates), and giving organisers a press-note template so local coverage names the speaker the same way every time (e.g. "बाल व्यास मानस जी महाराज").

### E1. Sandipani (Bhaishri Rameshbhai Oza). https://sandipani.org
- **Offers:** an ashram/organisation site. "Katha News" contains **per-event recap articles by city** (Leicester, Detroit, Greenville, Atlanta/NJ, Patna, Delhi), long-form (the Leicester recap is about 38 minutes of reading per the page), with embedded YouTube. There are also forthcoming events, donations, e-books and a Gujarati/Hindi/English archive. [fetch, H]
- **Booking:** the recap page has no request process, only a generic contact link. [fetch, M]
- **Meta:** OG type article, author, published 2016-07-26 / modified 2019-02-23. The canonical slug "bhagavat" does not match the og:url "bhagawat". JSON-LD was not visible (unverified). [fetch, M]
- **Strength:** an archive of recaps going back years, ranking for "Bhagwat Katha in USA/UK/Delhi/Patna".
- **Opportunity:** **highest-leverage pattern found.** Publish a recap page for every katha the client gives (city, venue, dates, prasang per day, photos, YouTube embeds) in Hindi, with an English summary. The Dehradun, Duddhi (Sonbhadra) and Sant Kabir Nagar kathas below are ready-made first entries if confirmed as his.

### E2. Devotional TV/YouTube channels: Santvani Channel, Sadhna TV, Sanskar
- Santvani broadcast "परम पूज्य बाल व्यास मानस जी महाराज" live (see section 3). Sadhna TV uploaded clips. Sanskar is listed as the broadcaster on BhaktiBharat event posts. [fetch, H]
- **Lead capture:** a yajman/sponsor phone number in the video description (Santvani). [fetch, H]
- **Opportunity:** these channels already carry the client's name in video titles. The official site should embed and cite them (VideoObject) and link back. Ask the channels to link the official site in descriptions.

### E3. Gita Press (Gorakhpur): spiritual publishing
- The official site (gitapress.org) did **not** surface in this tool's results. Only Wikipedia, Britannica, exoticindia and archive.org scans of Gita Press texts did. [snippet, H that it was not observed; the site itself was not fetched]
- **Relevance:** its texts (Ramcharitmanas, Bhagwat) are what "मानस" queries resolve to, so Gita Press is a *meaning* competitor more than a booking one.
- **Opportunity:** cite Gita Press editions in Hindi katha-prasang articles for E-E-A-T. Not otherwise a direct competitor.

### Others observed (not deep-dived)
- **chardhamtour.in**: a travel agency with city pages for Bhagwat Katha in Haridwar and Srinagar Garhwal. [snippet] Shows that city plus katha pages from agencies do rank.
- **madanmohanjitemple.com/katha-bhagwat**: a temple's own katha page. [snippet]
- **maanmandir.org**: Bhagwat katha category archive with USA telecasts. [snippet]
- **smartpuja.com**: a pandit booking blog with city pages (Agra, Mumbai, Delhi, Chennai) for pujas. No Bhagwat-specific page was seen. [snippet]
- **zeffy.com / raceroster.com**: diaspora event ticketing pages for Bhagwat katha. [snippet]

---

## 3. Existing web mentions of the client and name collisions

| # | URL | What it says | Source / Conf |
|---|---|---|---|
| M1 | https://manasbhakti.com/ | **Manas Bhakti (मानस भक्ति)**, a Hindi "spiritual and religious digital platform". Video cards are credited "BAL VYAS MANAS JI MAHARAJ" / "Baal Vyas Manas ji Maharaj". Upcoming events: Ram Katha on 15 Aug 2026 in Noida; Bhagwat Katha 2 Sep 2026 and Shiv Mahapuran 21 Sep 2026 (venue TBA). The speaker for these events is not named. It also sells a pooja shop (Gangajal, kits, idols) and astrology services (Kundli ₹999, matching ₹1,499, gemstone ₹799). It has a phone number, an info@ email, a contact page and an admin login. Title "Home \| भक्ति, ज्योतिष और पूजा सामग्री"; meta description "Manas Bhakti — कथा, ज्योतिष परामर्श और शुद्ध पूजा सामग्री।". No owner, address or biography is shown, the social links are `#` placeholders, the footer reads "© 2026 Manas Bhakti", and the fetcher saw no JSON-LD (unverified). | [fetch] H for content. **Who owns it is not stated; the client should confirm whether this is his/his team's site.** The search tool did NOT return manasbhakti.com for the query "manasbhakti.com" (it returned unrelated "bhakti" apps), so it showed no visibility in this tool. |
| M2 | https://balvyasmanasjimaharaj.websites.co.in/ (302 → balvyasmanasjimaharaj.com.free) | A free Websites.co.in page "Bal Vyas Manas Ji Maharaj / बाल व्यास मानस जी". Address "Unnamed Road, Vrindavan, Uttar Pradesh", PIN 486886 (which is an MP PIN; the address also says "Madhya Pradesh"). Map at Vrindavan coordinates. Masked phone and email, WhatsApp, an enquiry form. Its only post is a welcome post dated 1 Jan 2021. **Notice: trial expired / site inactive; identity unverified.** Category "Education". | [fetch] H. **NAP risk:** a stale, inconsistent Vrindavan/MP address under the exact brand name. Recommend the owner claims and updates it, or removes it. |
| M3 | https://youtube.com/watch?v=5pVie---MY8 | "D-LIVE \|\| DAY-1 \| श्रीमद्भागवत कथा \| परम पूज्य बाल व्यास मानस जी महाराज \| टपकेश्वर महादेव, देहरादून". Channel **Santvani Channel**, streamed live **1 Jun 2024**. The description gives a yajman contact number (the channel's). | [fetch, YouTube metadata only] H |
| M4 | https://www.youtube.com/watch?v=wnvujsPg4bA | "सेठ जी ने कहा पूजा कर दो पैसे नहीं दूंगा…". Channel **Sadhna TV**, uploaded **29 Jun 2024**. The description names "PP Shri Bal Vyas Manas Ji Maharaj". | [fetch] H |
| M5 | https://www.youtube.com/watch?v=Zh-1hzLI2KM | "मांस खाने वाले लोग जरूर सुने…". Returned for `"Bal Vyas Manas" katha`. The fetch returned no metadata, so the link to the client is **unverified**. | [snippet] L |
| M6 | https://www.youtube.com/watch?v=Rc-u-3Nj0qc | "जीवन में अगर कुछ सीखना है तो आप नाली के कीड़े से भी सिख सकते है?". Returned for the same query. Not fetched. | [snippet] L |
| M7 | https://indiantvnews.in/archives/167648 | ITN National, published **19 May 2026**: "दुद्धी में श्रीमद् भागवत कथा में बाल व्यास मानस ने कृष्णभक्ति व संस्कृति रक्षा का संदेश दिया". **Duddhi, Sonbhadra (UP)**, Shri Ramleela stage in the tehsil compound, day 5 of 7. He is called "**अंतरराष्ट्रीय कथा वाचक** बाल व्यास मानस जी महाराज". | [fetch] H |
| M8 | https://www.amarujala.com/uttar-pradesh/kushinagar/the-shrimad-bhagavat-katha-grants-liberation-from-the-fear-of-birth-and-death-kushinagar-news-c-209-1-sgkp1039-148388-2026-04-01 | Amar Ujala, published **1 Apr 2026**: "कथा व्यास मानस जी महाराज" at a Shrimad Bhagwat Katha in **Nedula, Sant Kabir Nagar**, day 2 (Shukdev, Parikshit, Kapil-Devahuti). | [fetch] H for content; **M that it is the same person** ("Bal Vyas" is not used) |
| M9 | https://www.amarujala.com/uttar-pradesh/kushinagar/the-kalki-avatar-will-manifest-for-the-destruction-of-the-wicked-kushinagar-news-c-209-1-sgkp1039-148500-2026-04-03 | Same series, published 3 Apr 2026: "मानस जी महाराज" (कथा व्यास), Sati and Dhruv prasang, Nedula. | [fetch] H / identity M |
| M10 | https://www.amarujala.com/uttar-pradesh/kushinagar/joy-fills-the-home-of-nanda-glory-to-the-beloved-lord-krishna-kushinagar-news-c-209-1-sgkp1039-148545-2026-04-04 | Same series, published 4 Apr 2026: Krishna Janmotsav, "मानस जी महाराज". | [fetch] H / identity M |
| M11 | https://www.amarujala.com/uttar-pradesh/sant-kabir-nagar/ego-destroys-intelligence-khalilabad-news-c-209-1-sgkp1039-148576-2026-04-04 | Same katha, Nedula (Khalilabad): "मानस जी महाराज", Krishna bal leela. The fetcher reported the publish date as "4 May 2026", but the URL slug says 2026-04-04, which fits the series. **Treat the date as 4 Apr 2026 (Conf M).** | [fetch] H / identity M |

**Not him (name or keyword collisions):**
- https://www.amarujala.com/uttar-pradesh/varanasi/the-story-of-bhagwat-is-like-nectar-balvyasa-varanasi-news-c-20-vns1056-1069889-2025-07-29: the "बालव्यास" here is **पं. श्रीकांत शर्मा बालव्यास** (Varanasi, Jul 2025). **"Bal Vyas" is a generic title used by other young speakers**, so the brand needs "Manas" kept attached every time. [fetch] H
- **"Manas" = Ramcharitmanas:** Morari Bapu's katha series are all titled "Manas <X>" (chitrakutdhamtalgajarda.org booklets: Manas Mahimna, Manas Katha, Manas Bihari…). They dominate "Manas Ji Maharaj" and "Manas Baba". Hindi "मानस जी महाराज" resolves to Tulsidas/Ramcharitmanas pages. [snippet] H
- **"Maharaj Ji" / Hans Ji Maharaj** (wiki entries) take the generic part of the brand query. [snippet] H
- **"Manas Baba":** no distinct person by that name was found in this tool. Results were Morari Bapu "Manas" booklets only. [snippet] M
- **Manasa Bhakti Sutra** (Chinmaya eShop) and "Manatarang" (App Store) came up for "manasbhakti.com". They are unrelated. [snippet] H
- **ramkinkar ji maharaj "Manas Aur Bhagwat Me Panchhi"** (ebook) came up for the Hindi Bal Vyas query. Unrelated. [snippet] H

**Not found (= unavailable):** Instagram, Facebook or X profiles for the client (a search returned unrelated "Gen Z baba" articles); a Wikipedia/Wikidata entry; a Google Business Profile (not checkable with these tools); any booking-platform listing (IndiaMART, Poojat, 99Pandit) under his name.

---

## 4. Opportunity summary for the official site (from the evidence above)

1. **Claim the entity:** pick one canonical name string in Hindi and English ("बाल व्यास मानस जी महाराज" / "Bal Vyas Manas Ji Maharaj"). Use it on the site, YouTube channels, news press notes and manasbhakti.com, and add Person + Organization JSON-LD with `sameAs` links to the verified profiles. Fix or remove the stale websites.co.in page with the Vrindavan/MP address.
2. **Decide how manasbhakti.com relates to the official site.** If it is his, either consolidate it or cross-link it with a clear `sameAs`. Note that it mixes katha with astrology and a shop, which may dilute a speaker brand. **This is the client's call.**
3. **Hindi booking page** ("भागवत कथा / राम कथा आयोजन हेतु संपर्क"): WhatsApp and a form (city, dates, days, venue, audience), formats, host preparation, FAQs. The Hindi booking SERP in the tool is IndiaMART plus BhaktiBharat, with no speaker sites. Gap: Conf M.
4. **Katha recap archive (Sandipani pattern):** one page per katha (Dehradun Jun 2024; Nedula, Sant Kabir Nagar, Apr 2026; Duddhi, Sonbhadra, May 2026, if confirmed), with Event + VideoObject schema, YouTube embeds and links to the news coverage.
5. **Region pages only where real kathas happened** (Bihar/UP cities). The Patna results in the tool are news-only. Avoid doorway-style city pages with no real events.
6. **Press page** listing the Amar Ujala and ITN coverage, plus a press-note template for organisers.
7. **Off-site:** a BhaktiBharat Bhaktmal profile, inclusion in "top katha vachak" listicles, and video descriptions on Santvani/Sadhna linking to the official site. **These are suggestions only; no outreach was done.**
8. **Diaspora (USA/UK):** these results are owned by established names through event recaps and PR. Low priority until there is a real overseas katha to recap.
