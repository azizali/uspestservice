# Local SEO Analysis: unitedstatespestservice.com
Date: 2026-12-10 · Method: HTML fetch of homepage, sub-pages, sitemaps and robots.txt, then **verified in a real browser (Brave/Chromium 156)**: rendered site pages, the live Google Business Profile (via the site's own place ID), and BBB. Yelp blocked the browser (bot wall), so it is unverified. No geo-grid or backlink data.

## Verification log (browser-confirmed)

| Claim | Result |
|---|---|
| Footer NAP on rendered pages | **Confirmed.** 211 W Main St, Middletown, NY 10940 · 845-313-7101 · info@uspestservice.com |
| GBP name / phone / website | **Match the site.** "United States Pest Service", (845) 313-7101, unitedstatespestservice.com |
| GBP category / rating / hours | "Pest control service", **5.0 stars**, **"Open 24 hours"** (so the schema's 24/7 hours match GBP) |
| GBP address | **Not shown on the public listing.** The map centers on a regional point (41.3150, -74.3249, zoom 10), which means the address is hidden and the listing is set up as a service-area business |
| GBP review count | Not visible in Google's limited logged-out view. **Unverified** |
| GBP booking link | Points to facebook.com/USpestservice |
| BBB | **Listed:** "United States Pest Service LLC", A+, **not BBB accredited**, 211 W Main St, Middletown, NY 10940, (845) 313-7101. NAP matches |
| Yelp | **Unverified** (blocked) |
| Reviews page | **Confirmed no embedded reviews.** Two Google links ("Review us on Google", "Read our reviews") plus a "TrustedSite Certified" badge |
| Newburgh "Boiling Spring" error | **Confirmed in the browser.** Checked all 30 city pages: only Newburgh has it |
| Dead links | The "Wildlife" tile on city pages links to `#` (Newburgh confirmed) |

## 1. Local SEO Score: 52/100

| Dimension | Weight | Score | Points |
|---|---|---|---|
| GBP signals | 25% | Partial (56%) | 14 / 25 |
| Reviews & reputation | 20% | Low (35%) | 7 / 20 |
| Local on-page SEO | 20% | Good (78%) | 15.5 / 20 |
| NAP & citations | 15% | Partial (53%) | 8 / 15 |
| Local schema | 10% | Partial (50%) | 5 / 10 |
| Local links & authority | 10% | Low (25%) | 2.5 / 10 |
| **Total** | | | **52 / 100** |

The on-page foundation is strong. The weak spots are review proof, schema accuracy and authority signals.

## 2. Business type
**Hybrid, leaning service-area business.** The footer shows 211 W Main St, Middletown, NY 10940 with a Google Maps embed. The site also has 22 city pages plus Orange, Rockland, Ulster and Dutchess `areaServed`. Customers are visited at their location, so the GBP should probably be set up as a SAB (see action 3).

## 3. Vertical: Home Services (Pest Control)
Signals: free estimate, licensed technician, 24-hour response, residential and commercial split, service-area pages. Correct schema type is `PestControlService`, a valid `LocalBusiness` subtype.

- **Services:** 14 residential pest pages and 8 commercial vertical pages, each a dedicated URL. This is the #1 local organic factor.
- **Coverage:** 22 city pages (Middletown, Newburgh, Goshen, Poughkeepsie, Kingston and others) plus 140 blog posts.
- **Structural gap:** commercial vertical pages are suffixed `-middletown-ny` only. Residential service pages are titled "Ant Control Middletown, NY" and are not tied to the other cities.

## 4. GBP checklist

| Signal | Status |
|---|---|
| Google Maps embed on page | Present (pin near 41.4475, -74.4394) |
| GBP short link (`maps.app.goo.gl/CdNNroJVruSQBmvf9`) | Present |
| Reviews page links to "Review us on Google" | Present |
| Business hours visible on page | **Missing** (GBP says "Open 24 hours") |
| Primary category | **Verified: "Pest control service"** (correct) |
| Secondary categories (up to 4) | Not visible logged out. Consider Wildlife removal service, Termite control service |
| Photos | Present (photo and "See photos" on the listing); count unverified |
| Address on GBP | Hidden (service-area setup). Consistent with how a pest company works |
| Posts, Verified badge | Cannot verify |
| GBP link points to homepage | Cannot verify. Per the Sterling Sky diversity-update caution, consider pointing it at a different page than your strongest organic one |
| Q&A | Public Q&A is being phased out. Answer common questions on-site instead (the city-page FAQs already do) |

## 5. Review health

| Item | Finding |
|---|---|
| Google rating on GBP | **5.0 stars** (browser-verified). Count not visible logged out |
| Google rating and count on site | **None shown.** No count, no star rating |
| `aggregateRating` schema | **Missing** on every page checked |
| On-site testimonials | 3 hardcoded quotes on homepage (Sheila G., Jessie O., Patrick M.), undated |
| Reviews page (`/reviews/`) | ~350 words: a "Review us on Google" link, a "Read our reviews" link to Google Maps, phone CTAs and a TrustedSite badge. **No reviews embedded** |
| Third-party review presence | Facebook, Instagram, YouTube, LinkedIn, TikTok linked in schema. **No Yelp or BBB link.** BBB has a listing (A+, not accredited). Homepage's primary image is a `Yelp.png` logo |
| Owner responses, velocity | Cannot assess without GBP data |
| Review gating | None detected |

The review trust signal is the biggest gap. You have a reviews page that shows no reviews.

## 6. NAP consistency

| Source | Name | Address | Phone |
|---|---|---|---|
| Footer HTML | United States Pest Service (©) | 211 W Main St, Middletown, NY 10940 | 845-313-7101 |
| Homepage JSON-LD (extra block) | United States Pest Service | 211 W Main St, Middletown, NY 10940 | +1-845-313-7101 |
| Google Business Profile (browser) | United States Pest Service | hidden (service-area) | (845) 313-7101 |
| BBB (browser) | United States Pest Service **LLC** | 211 W Main St, Middletown, NY 10940 | (845) 313-7101 |
| Yoast Organization JSON-LD | **"Exterminator \| Pest Control \| Middletown"** | none | none |
| Site title (Yoast WebSite) | **"Exterminator \| Pest Control \| Middletown"** | n/a | n/a |

Findings:
1. **Name conflict.** Yoast publishes a keyword-stuffed brand name as Organization and WebSite name, which contradicts the real name. The `<title>` of /contact/ and /reviews/ also end in "Exterminator | Pest Control | Middletown". Set the Yoast site and organization name to "United States Pest Service".
2. **Email domain mismatch.** The site is `unitedstatespestservice.com` but the email is `info@uspestservice.com`. Confirm both domains belong to you and that the GBP website URL is correct.
3. Phone and address are consistent across site, GBP and BBB. The `tel:` and `mailto:` links in the header/footer have a leading space encoded (`tel:%20845-313-7101`, `mailto:%20info@...`). Browsers usually tolerate it, but clean it up.
3a. Legal name differs slightly: BBB shows "United States Pest Service LLC". Use one agreed form on directories.
4. The footer reads "© 2025". Update to 2026.

## 7. Citations (Tier 1)
- **BBB: present** (A+, not accredited, NAP matches). **Google: present.** **Facebook: linked.**
- **Yelp: unverified** (browser was blocked). Check manually.
- Not checked: Apple Business Connect, **Bing Places** (feeds ChatGPT, Copilot, Alexa)
- Home Services directories: Angi, HomeAdvisor, Thumbtack, NPMA / NY state pest association listings
- Data aggregators: Data Axle, Foursquare, Neustar/TransUnion

## 8. Local schema

| Property | Status |
|---|---|
| Type `PestControlService` | Correct |
| name, address, telephone, url, email, foundingDate | Present |
| `areaServed` | Present but listed as county strings, not `City` / `AdministrativeArea` objects. Add the 22 cities |
| `sameAs` | Present (5 social profiles). **Missing** Yelp, BBB, Google Maps URL |
| `openingHoursSpecification` | Mon-Sun 00:00-23:59. **Matches the GBP ("Open 24 hours")**. Fine if you really take calls 24/7 |
| `geo` | **Missing** |
| `aggregateRating`, `priceRange`, `image`, `logo`, `hasMap` | **Missing** |
| `@id` link to Organization | **Missing.** The business block is unlinked and duplicates the Yoast Organization |
| Sitewide | Browser-rendered check: the same `PestControlService` block (same NAP) is on every page I tested (home, service, city, contact, blog, post), plus Yoast's graph. City pages add `FAQPage` (FAQ rich results are now limited to gov/health sites, so low value). Every page repeats the identical business block, with no per-city `Service` or `areaServed` |

Ready-to-use fix (merge into the existing homepage block; hours must be your real hours):

```json
{
  "@context": "https://schema.org",
  "@type": "PestControlService",
  "@id": "https://unitedstatespestservice.com/#organization",
  "name": "United States Pest Service",
  "url": "https://unitedstatespestservice.com/",
  "telephone": "+1-845-313-7101",
  "email": "info@uspestservice.com",
  "image": "https://unitedstatespestservice.com/wp-content/uploads/2023/03/USPS-Logo.png",
  "priceRange": "$$",
  "foundingDate": "2003",
  "address": {"@type":"PostalAddress","streetAddress":"211 W Main St","addressLocality":"Middletown","addressRegion":"NY","postalCode":"10940","addressCountry":"US"},
  "geo": {"@type":"GeoCoordinates","latitude":41.44752,"longitude":-74.43941},
  "hasMap": "https://maps.app.goo.gl/CdNNroJVruSQBmvf9",
  "areaServed": [
    {"@type":"City","name":"Middletown"},{"@type":"City","name":"Newburgh"},
    {"@type":"City","name":"Goshen"},{"@type":"City","name":"Poughkeepsie"}
  ],
  "openingHoursSpecification": {"@type":"OpeningHoursSpecification","dayOfWeek":["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],"opens":"00:00","closes":"23:59"},
  "aggregateRating": {"@type":"AggregateRating","ratingValue":"X.X","reviewCount":"N"},
  "sameAs": ["<GBP URL>","<Yelp URL>","<BBB URL>","https://www.facebook.com/USpestservice"]
}
```
Use the real rating and count from the GBP (rating is 5.0; get the count from your GBP dashboard). Only add `aggregateRating` if the reviews are shown on the page. The geo pin comes from the site's map embed (~41.4475, -74.4394).

## 9. Location page quality (30 city pages)

The sitemap lists **30** city pages. The nav menu links 22. Eight are missing from the menu (Middletown, Kingston, Warwick, Harriman, Wurtsboro, Montgomery, Washingtonville, Pine Bush); whether other pages link to them was not checked. Word counts across all 30 range from 2,451 (Wallkill) to 3,250 (Ellenville).

| Test | Result |
|---|---|
| Length | 2,700-2,900 words each (Newburgh 2,731; Goshen 2,888; Middletown 2,912) |
| Sentence overlap after city-name swap | **~2% shared** (Newburgh vs Goshen), <1% vs Middletown. Well above the 60-70% unique threshold |
| Doorway risk | **Low on duplication, but real on specificity.** No local roads, landmarks, neighbourhoods, local pest pressure, photos or area testimonials were detected. Text refers to "Orange and Rockland counties" generically |
| **Template error** | **The Newburgh page says "Serving Boiling Spring with safe, effective pest control"** (browser-confirmed). I checked the hero line on all 30 pages and only Newburgh has it. Other body copy was not audited |
| Dead link | "Wildlife" service tile links to `#` on the city pages |
| Crawlable URLs | `/pest-control-{city}-ny/`, flat root structure. Fine, but a `/areas/` hub would be a cleaner hub-and-spoke |
| City in title/H1 | Yes ("Pest Control Newburgh, NY") |
| Unique LocalBusiness schema per page | No |

Cross-check: schema claims Ulster and Dutchess, and pages exist for Kingston and Poughkeepsie, but the homepage copy says "Orange and Rockland". Make the story consistent.

## 10. Top 10 actions

**Critical**
1. **Show your reviews.** Embed live Google reviews on `/reviews/` and the homepage, with count and rating. Add matching `aggregateRating`.
2. **Fix brand name in Yoast** (Site name and Organization name to "United States Pest Service"). Removes the NAP/entity conflict in section 6.
3. **Align GBP and site.** The GBP hides the address (service-area setup, category "Pest control service" is correct), but the site and BBB show 211 W Main St. That is fine, but confirm the GBP lists the cities you target as service areas, and replace the Facebook "booking link" with a site URL.

**High**
4. Fix the "Boiling Spring" error on the Newburgh page and the dead "Wildlife" link; link the 8 city pages missing from the menu.
5. Replace the schema block with the section 8 version: `@id`, `geo`, city `areaServed`, Yelp/BBB/GBP in `sameAs`.
6. Make city pages genuinely local: neighbourhoods, common local pest problems, a job photo, a quote from a customer in that town. Give each a unique LocalBusiness `Service` + `areaServed` block.
7. Claim Bing Places, Apple Business Connect and Yelp; consider BBB accreditation (the listing exists but is unaccredited); then submit to the 3 data aggregators.

**Medium**
8. Add visible business hours and a short "licensed, insured" proof block with the NYS DEC pesticide business registration number. None found on the pages checked.
9. Build local authority: Orange County and Middletown Chambers of Commerce, BBB accreditation, local news and sponsorships. No chamber, BBB or press signals were found on the pages checked.

**Low**
10. Update the © year, drop `FAQPage` schema expectations (no rich result), and run `/seo geo https://unitedstatespestservice.com/` for AI-search visibility, since ChatGPT draws on Bing, Yelp and BBB.

## 11. What this analysis could not assess
Geo-grid and local pack rank, GBP Insights (calls, directions, views), GBP secondary categories, posts, review count and velocity (Google's logged-out view hides them), Yelp (blocked), Bing Places and Apple listings, real backlink profile and Domain Authority, mobile page speed and Core Web Vitals, and full body copy of all 30 city pages (only the hero line was checked on all; 3 read in full). Paid tools to fill the gaps: BrightLocal, Local Falcon or Whitespark (grids, citations, reviews), Ahrefs or Semrush (links), Google Business Profile dashboard.
