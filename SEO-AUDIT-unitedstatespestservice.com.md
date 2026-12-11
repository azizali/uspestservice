# SEO Audit: unitedstatespestservice.com
Date: 2026-12-10 · Site type: local service business (pest control, WordPress + Elementor + Yoast, behind Cloudflare)
Method: crawled all **203** sitemap URLs (63 pages, 140 posts); header and redirect tests; Lighthouse 13.8 (mobile, lab data) in Brave/Chromium; JSON-LD read from rendered DOM in a browser on 6 page types. No Search Console, analytics or backlink data, so indexation, traffic and rankings are **unmeasured**. Local/GBP/NAP findings are in `LOCAL-SEO-ANALYSIS-unitedstatespestservice.com.md`.

## Executive summary
Overall: **technically healthy and crawlable; the problems are in titles, mobile LCP, image alt text and internal linking.** Lighthouse SEO = 100, Best Practices = 96, Performance = 79, Accessibility = 83.

Top issues:
1. **Titles are too long and suffixed with a keyword-stuffed brand.** 156 of 203 pages exceed 60 characters (average 82). All 140 posts and 8 pages end with "- Exterminator | Pest Control | Middletown". Google will truncate or rewrite them.
2. **Mobile LCP is 4.7 s** (poor; target under 2.5 s). Lighthouse flags LCP discovery, render-blocking resources (~1.2 s) and 322 KiB unused JavaScript.
3. **8 pages have no internal links to them**: 6 city pages (Harriman, Kingston, Pine Bush, Warwick, Washingtonville, Wurtsboro), plus `/reviews/` and `/follow/`.
4. **28 of 140 posts have no meta description** (and 4 pages: reviews, follow, privacy, terms). Meta descriptions on 30 pages exceed 160 characters.
5. **Real images ship with empty alt text** (hero, about, logo images). The audit counts `alt=""` on 34 of 50 images on the homepage.

Quick wins: fix the Yoast brand/title template, add 8 internal links, add missing meta descriptions, give meaningful images alt text.

## Technical SEO

### Crawlability and indexation (healthy)
| Check | Result |
|---|---|
| robots.txt | Yoast default: `Disallow:` empty, sitemap declared. Nothing blocked |
| Sitemaps | `sitemap_index.xml` has `post-sitemap` (140) and `page-sitemap` (63). **All 203 URLs return 200**, no redirects, no 4xx/5xx |
| Noindex | None on any of the 203 pages |
| Canonicals | Present on all 203, all self-referencing, no mismatches |
| Redirects | http to https, www to non-www, `/index.php` to `/`, and no-trailing-slash to trailing slash all resolve with a single hop (http://www takes 2 hops) |
| 404 handling | Real 404 for a nonexistent URL (not a soft 404) |
| Sitemap hygiene | robots.txt points to `sitemap_index.xml`; `/sitemap.xml` also returns 200. Fine |
| Index status | **Unmeasured** (no Search Console). Check "Indexed vs. 203 submitted" |

### Internal linking and architecture
- **Orphans (no inbound link from any sitemap page):** `/pest-control-harriman-ny/`, `/pest-control-kingston-ny/`, `/pest-control-pine-bush-ny/`, `/pest-control-warwick-ny/`, `/pest-control-washingtonville-ny/`, `/pest-control-wurtsboro-ny/`, `/reviews/`, `/follow/`. (Middletown and Montgomery city pages were linked by at least one page.)
- **Weakly linked:** `/commercial-pest-control/` has 1 inbound link. Many posts have only 2-3 (e.g. `/are-hornets-aggressive/`, `/bathroom-ants/`, `/can-you-hear-termites/`).
- The `/blog/` page is the only posts hub; no category hubs tie posts to service pages (e.g. termite posts to `/termite-control/`).
- **Dead link:** "Wildlife" tile on city pages points to `#`.
- Two near-duplicate service entry points: `/residential-pest-control/` and `/residential-pest-control-orange-rockland-county/` (and the same for commercial). Not canonicalized to each other (each self-canonical). Confirm which is primary and redirect or consolidate.

### Speed and Core Web Vitals (Lighthouse mobile, lab data, one run)
| Metric | Value | Rating |
|---|---|---|
| LCP | **4.7 s** | Poor (<2.5 s good) |
| FCP | 2.4 s | Needs work |
| TBT | 90 ms | Good |
| CLS | 0.056 | Good (<0.1) |
| Speed Index | 2.9 s | Good |
| TTI | 8.5 s | Poor |
| Server response (TTFB) | 80-90 ms, Cloudflare cache HIT | Excellent |
| Page weight | 1,185 KiB | OK |

INP and real-user (field) Core Web Vitals are **unmeasured**; check Search Console's CWV report.

Causes found: LCP resource discovery problem, render-blocking resources (est. 1.2 s saving), 322 KiB unused JavaScript (Elementor), image delivery (27 KiB), cache lifetimes. The homepage HTML alone is 449 KB. Many images use a lazy-load placeholder (`data:image/gif`) for everything, so the LCP image must be exempted from lazy loading and preloaded.

### Security and mobile
- HTTPS everywhere, no http:// resources on rendered pages, valid certificate (served via Cloudflare).
- **No `Strict-Transport-Security` header** (bonus). Enable HSTS in Cloudflare.
- Viewport meta present on all 203 pages. Mobile-first fine. Lighthouse accessibility 83: color-contrast failures on Elementor button text and "read more" links.
- Not tested: back-button hijacking (no third-party ad scripts seen; not exercised in a browser flow).

### Schema (read from the rendered DOM in a browser)
Every page tested has Yoast's graph (WebPage, BreadcrumbList, WebSite, Organization) plus a separate `PestControlService` block. City pages add `FAQPage`; posts add `Article` with author **"gary gill"** (lowercase, no visible byline on page).
- Yoast WebSite/Organization name is "Exterminator | Pest Control | Middletown", which conflicts with the real brand.
- `BreadcrumbList` has only one item ("Home") on pages I checked; deeper pages should show the path.
- No `aggregateRating` and no `geo`. Details in the local report.

## On-page SEO

### Titles
- 156 of 203 over 60 characters; average 82; longest 123.
- Pattern: pages = "Service City, NY | United States Pest Service" (good, ~50 chars). Posts and several pages = "Post title - Exterminator | Pest Control | Middletown" (stuffed suffix; 148 pages share it).
- Fix: Yoast, set the separator/site name to "United States Pest Service" and drop the suffix on posts, or shorten to ~55 chars.
- Examples: "How Commercial Pest Control Helps Hotels Manage Pest Risks During Holiday Travel - Exterminator | Pest Control | Middletown" (123 chars); "About Us - Exterminator | Pest Control | Middletown"; "Contact - Exterminator | Pest Control | Middletown".
- No duplicate titles (all 203 unique).

### Meta descriptions
- 32 of 203 missing: 28 posts (and `/blog/`) plus `/follow/`, `/reviews/`, `/privacy-policy/`, `/terms-and-conditions/`. Google will auto-generate snippets.
- 30 over 160 characters (truncation). No duplicates among those present.

### Headings
- **Exactly one H1 on all 203 pages**, aligned with title and URL on service/city pages. Good.

### Content
| Template | Finding |
|---|---|
| Service pages (14 residential, 8 commercial) | ~1,100-1,200 words (e.g. Ant Control 1,169). Adequate; thin vs. competitors if they run 1,500+. **Unmeasured vs. competitors** |
| City pages (30) | 2,450-3,250 words, ~2% sentence overlap after city swap, so not duplicated. Generic about local specifics (see local report) |
| Posts (140) | Median 1,270 words; none under 681. Good depth. Some are very old (e.g. `/can-you-hear-termites/` published 2023-09-20, modified 2023-09-29) with no visible author byline |
| Utility pages | `/reviews/` 347 words, `/follow/` 343, `/contact/` 444, `/about-us/` 475. All low; `/reviews/` and `/follow/` are orphaned |
| Title/H1 cannibalization risk | Residential and commercial have two URLs each; many posts target similar roach/termite/bed-bug questions. Run a Search Console query-to-page check |

E-E-A-T gaps: no visible author bylines or credentials, no license/DEC registration number found, no case studies or before/after photos, and testimonials are undated.

### Images
- Rendered DOM check: homepage 34 of 50 images, city page 32 of 48, `/ant-control/` 6 of 6 have empty `alt=""`. Logo, banner and about photos are among them.
- Lighthouse `image-alt` passes (empty alt is treated as decorative), so decide per image: informative images need descriptive alt.
- Formats: JPEG/PNG used widely; WebP referenced on some pages. Image delivery savings of 27 KiB flagged.

## Prioritized action plan

**1. Critical (blocking or high impact)**
1. Fix LCP on mobile: preload the hero image, exclude it from lazy loading, defer render-blocking CSS/JS, remove unused Elementor JavaScript. Target LCP under 2.5 s.
2. Fix the Yoast Organization/WebSite name and the title template suffix (also fixes NAP/entity conflict from the local report).
3. Link the 6 orphaned city pages and `/reviews/` from the "Area We Serve" menu and a /service-areas/ hub; add a footer link to Reviews.

**2. High impact**
4. Add meta descriptions to the 32 missing pages (posts first); trim the 30 over 160 characters.
5. Add descriptive alt text to informative images (hero, about, team, service photos).
6. Consolidate `/residential-pest-control/` vs `/residential-pest-control-orange-rockland-county/` (and commercial); 301 or canonical to one.
7. Add visible author bylines with credentials to posts; fix author name "gary gill" capitalization; add a real author page.
8. Complete BreadcrumbList on deep pages and per-city `Service`/`areaServed` (see local report).

**3. Quick wins**
9. Enable HSTS in Cloudflare; fix the dead "Wildlife" `#` link; fix color-contrast on buttons.
10. Link new posts to the matching service page (and back) to lift the weakly-linked posts.

**4. Long-term**
11. Refresh high-traffic posts from 2023 with real updates (do not bump dates without changes).
12. Connect Search Console and Bing Webmaster Tools; review index coverage, CWV field data, queries ranking positions 8-20, and cannibalization between near-duplicate posts.

## Not assessed
Search Console data (indexation, queries, CWV field data, INP), analytics, backlinks, competitor benchmarks, back-button behavior, desktop Lighthouse run, JavaScript-rendered content differences (static HTML and rendered DOM looked equivalent on pages checked).
