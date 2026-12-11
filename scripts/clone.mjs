// Mirrors unitedstatespestservice.com into ./public (assets) and ./src/data/pages (HTML).
// Usage: node scripts/clone.mjs
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const ORIGIN = 'https://unitedstatespestservice.com';
const ROOT = path.resolve(import.meta.dirname, '..');
const PUBLIC = path.join(ROOT, 'public');
const PAGES = path.join(ROOT, 'src/data/pages');
const UA = 'Mozilla/5.0 (static-mirror)';

async function get(url, binary = false) {
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(url, { headers: { 'user-agent': UA }, redirect: 'follow' });
      if (!r.ok) return null;
      return binary ? Buffer.from(await r.arrayBuffer()) : await r.text();
    } catch { await new Promise(r => setTimeout(r, 500 * (i + 1))); }
  }
  return null;
}

async function pool(items, n, fn) {
  let i = 0;
  await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const it = items[i++]; await fn(it); } }));
}

// ---- 1. page list
const locs = async (u) => [...(await get(u) ?? '').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
const urls = [...new Set([...(await locs(`${ORIGIN}/post-sitemap.xml`)), ...(await locs(`${ORIGIN}/page-sitemap.xml`)), `${ORIGIN}/`, `${ORIGIN}/404-page-not-found/`])];
console.log('pages:', urls.length);

// ---- 2. fetch pages
const assets = new Set();
const assetRe = /https?:(?:\\?\/){2}unitedstatespestservice\.com((?:\\?\/)(?:wp-content|wp-includes)(?:\\?\/)[^"'\s)<>\\,;]+)/g;
const unesc = s => s.replace(/\\\//g, '/');
const collect = (text) => { for (const m of text.matchAll(assetRe)) assets.add(unesc(m[1]).split('#')[0].split('?')[0]); };

const pages = {};
await pool(urls, 8, async (u) => {
  const html = await get(u);
  if (!html) { console.warn('FAILED', u); return; }
  pages[u] = html; collect(html);
});

// Elementor lazy-loads widget code as chunks whose names are not listed in the HTML; probe known names.
const CHUNKS = 'accordion alert animation background-slideshow background-video contact-buttons container-grid-container container-shapes counter dialog e-lightbox e-swiper-container e-widget-swiper floating-bars image-carousel lightbox-lightbox nested-accordion nested-tabs progress section-shapes section-stretched-section share-link sticky swiper tabs text-editor text-path toggle video wp-audio anchor image'.split(' ');
for (const c of CHUNKS) assets.add(`/wp-content/plugins/elementor/assets/js/chunks/${c}.min.js`);

// ---- 3. assets (iterate: CSS may reference more)
const done = new Set();
async function fetchAssets() {
  const todo = [...assets].filter(a => !done.has(a) && /\.[a-z0-9]{2,5}$/i.test(a));
  if (!todo.length) return false;
  await pool(todo, 12, async (a) => {
    done.add(a);
    let p; try { p = decodeURIComponent(a); } catch { p = a; }
    const dest = path.join(PUBLIC, p);
    if (!dest.startsWith(PUBLIC)) return;
    const buf = await get(ORIGIN + a, true);
    if (!buf) { console.warn('asset failed', a); return; }
    try { await mkdir(path.dirname(dest), { recursive: true }); await writeFile(dest, buf); } catch (e) { console.warn('write failed', a, e.code); return; }
    if (/\.(css|js|svg)$/i.test(a)) {
      const t = buf.toString('utf8'); collect(t);
      if (/\.css$/i.test(a)) {
        // relative url() refs inside CSS
        for (const m of t.matchAll(/url\(\s*['"]?(?!data:|https?:|\/\/|#)([^'")]+?)['"]?\s*\)/g)) {
          const ref = m[1].split('#')[0].split('?')[0];
          assets.add(path.posix.normalize(path.posix.join(path.posix.dirname(a), ref)));
        }
      }
    }
  });
  return true;
}
while (await fetchAssets());
console.log('assets:', done.size);

// ---- 4. rewrite + save pages
const rewrite = (html) => html
  .replace(/https?:(\\?\/){2}unitedstatespestservice\.com(\\?\/)(wp-content|wp-includes)/g, (_, a, b, c) => `${b}${c}`)
  .replace(/(<a\b[^>]*\shref=["'])https?:\/\/unitedstatespestservice\.com(\/[^"']*)?/g, (_, a, p) => `${a}${p ?? '/'}`);

await mkdir(PAGES, { recursive: true });
const index = [];
for (const [u, html] of Object.entries(pages)) {
  let slug = new URL(u).pathname.replace(/^\/|\/$/g, '') || 'index';
  const file = slug.replace(/\//g, '__') + '.html';
  await writeFile(path.join(PAGES, file), rewrite(html));
  index.push({ slug, file });
}
await writeFile(path.join(PAGES, '_index.json'), JSON.stringify(index, null, 1));
console.log('saved pages:', index.length);
