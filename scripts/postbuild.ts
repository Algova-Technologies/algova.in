// Called from buildEnd in react-router.config.ts: sitemap.xml, robots.txt, _redirects and 404.html.
import { existsSync, copyFileSync, writeFileSync } from "node:fs";
import { LANGS, PAGES, REMOVED, SITE_URL, canonical, href, withLang } from "../app/site";

export default function postbuild(out: string) {
const today = new Date().toISOString().slice(0, 10);

// Translated pages list their language versions; legal pages exist only in English (other-language copies point to it).
const urls = PAGES.flatMap((p) =>
  (p.legal ? (["en"] as const) : LANGS).map((lang) => {
    const alt = p.legal ? "" : LANGS.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${canonical(withLang(p.path, l))}"/>`).join("");
    return `  <url><loc>${canonical(withLang(p.path, lang))}</loc>${alt}<lastmod>${today}</lastmod><priority>${p.path === "/" ? "1.0" : "0.8"}</priority></url>`;
  }),
);
writeFileSync(
  `${out}/sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`,
);

writeFileSync(`${out}/robots.txt`, `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

// Old URLs (already indexed by Google) get real 301s through Netlify's _redirects file.
const moves = [
  ...PAGES.filter((p) => p.legacy && p.path !== "/").map((p) => [`/${p.legacy}`, p.path]),
  ...REMOVED.flatMap((r) => [[r.path, r.to], ...(r.legacy ? [[`/${r.legacy}`, r.to]] : [])]),
];
writeFileSync(`${out}/_redirects`, moves.map(([from, to]) => `${from} ${href(to)} 301`).join("\n") + "\n");

// Netlify serves 404.html for unknown paths.
const fallback = `${out}/__spa-fallback.html`;
if (existsSync(fallback)) copyFileSync(fallback, `${out}/404.html`);

console.log(`postbuild: sitemap (${urls.length} URLs), robots.txt, ${moves.length} redirects`);
}
