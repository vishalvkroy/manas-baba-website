# 03 · Keyword research: analysis

Research date: 2026-12-06 · Market: India (gl=in), Hindi + Hinglish + English
Raw data: `03-keyword-research.csv` (72 keywords), `evidence/2026-12-06-autocomplete-google-youtube.json`, `evidence/2026-12-06-google-trends.txt`, script `evidence/kw_suggest.py`.

## Method and limits

| Source | What it gives | Cost |
|---|---|---|
| Google autocomplete (gl=in, hl=hi/en) | Proof that people really type a query | Free |
| YouTube autocomplete (gl=in) | Proof of video demand | Free |
| Google Trends (India, 5 years, via pytrends) | **Relative** interest 0–100 inside one comparison group | Free |

**Not available:** monthly search volume, keyword difficulty, CPC. These are marked `unavailable` in the CSV. Nothing was estimated. To get real volumes, vishal can open a free Google Ads account and use Keyword Planner (no ad spend needed for ranges). DataForSEO is the paid alternative and is not recommended yet.

Trends numbers compare terms only within the same group; a 0 means "too small to show", not "zero searches".

## Findings

### 1. People already search for him by name
- Google autocomplete returns **"bal vyas manas ji maharaj"**.
- YouTube suggests **"bal vyas manas ji maharaj live today"**, and "manas ji maharaj ki katha / bhajan / bhagwat katha / live".
- So brand demand exists, mostly on YouTube and mostly for **live** and **full katha** video.
- Problem: "मानस" collides with Ramcharitmanas, Manas Das Ji Maharaj (Ayodhya), Manas Shukla, Manas Pariwar and Manas Bhawan. Search engines need strong entity signals (one exact name everywhere, Person schema, sameAs links to official channels) to separate him.

### 2. Organisers search in a very specific way
Real autocomplete queries from people planning a katha:
- **Cost:** "bhagwat katha karwane ka kharcha", "kharcha kitna aata hai", "katha vachak fees / price list".
- **Contact:** "katha vachak contact number", "bhagwat katha vachak near me", **"katha vachak from bihar"**, **"bhagwat katha vachak in bihar"**.
- **Practical:** "kitne din ki hoti hai", "ke niyam", "samagri list", "kalash yatra ka mahatva", "ka aayojan", "invitation card".
These are the queries that bring bookings. Today IndiaMART and directories answer them; no kathavachak site does it well.

### 3. Hinglish beats Hindi script
"bhagwat katha" (Romanised) scores 46 against 22 for "भागवत कथा" in the same group. Hindi-script queries often autocomplete into Romanised text. Every Hindi page needs Hinglish terms in its title/description too, and the English pages should keep Hinglish words (katha, vachak, kharcha).

### 4. Topic interest (India, 5-year mean, relative)
| Group | Values |
|---|---|
| English | bhagwat katha 31 · ram katha 28 · katha vachak 6.5 · shiv mahapuran 5 · "bhagwat katha booking" 0 |
| Hindi | सुंदरकांड 43 · भागवत कथा 22 · राम कथा 15 · शिव महापुराण 3 · कथा वाचक 2.6 |

Nobody types "booking". They type "kharcha", "contact number" and "vachak". Page copy should use their words.

### 5. Regions
Within "bhagwat katha", **Bihar (55)**, Jharkhand (50), UP (46), Delhi (47), MP and Chhattisgarh rank high. That fits his base. Bihar + UP + Jharkhand are the first local focus.

### 6. City searches are event searches
"<city> bhagwat katha today / live / 2026 / upcoming" is common, and usually attached to famous names. Real event pages with dates, venue and live links can win these; empty city pages cannot (and are forbidden by the brief as doorway pages).

### 7. International
"bhagwat katha usa/uk/canada/dubai" exists but is tied to famous speakers' tours. No evidence he has kathas abroad, so deferred.

## What this means
1. Win the **name** first (cheapest, highest intent).
2. Build **one strong Hindi booking page** that answers cost, days, rules, samagri and contact, using organisers' own words.
3. Make every **event page** a real local page (before: details; after: recap, photos, video).
4. Put **live** front and centre, because "live today" is what YouTube users ask for.
5. Volumes stay unknown until Keyword Planner access.

See `03-keyword-clusters.md`, `03-keyword-prioritisation.md` and `03b-growth-playbook.md`.
