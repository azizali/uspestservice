# unitedstatespestservice.com – static Astro clone

A static mirror of the WordPress/Elementor site, served by Astro.

- `npm run clone` – re-crawl the live site (sitemaps → `src/data/pages/*.html`, assets → `public/wp-content`, `public/wp-includes`)
- `npm run dev` / `npm run build` / `npm run preview`
- `src/pages/[...slug].astro` renders every captured page (head/body injected verbatim, WP-only discovery links stripped)

## Known limitations (need a backend or a service)
- Contact/quote forms and Elementor "Load More" (blog) post to `admin-ajax.php` – they do nothing without WordPress.
- Cloudflare Turnstile / TrustedSite widgets still load from their CDNs.
- Canonical, OG and JSON-LD URLs still point at the live domain (intentional, for SEO).
