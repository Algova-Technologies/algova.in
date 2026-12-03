// Called from buildEnd in react-router.config.ts: sitemap.xml, robots.txt, and redirect stubs so
// old .html URLs (already indexed by Google) land on the new clean URLs.
import { existsSync, copyFileSync, mkdirSync, writeFileSync } from "node:fs";
import { PAGES, REMOVED, SITE_URL, canonical, href } from "../app/site";

export default function postbuild(out: string) {
const today = new Date().toISOString().slice(0, 10);

writeFileSync(
  `${out}/sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGES.map((p) => `  <url><loc>${canonical(p.path)}</loc><lastmod>${today}</lastmod><priority>${p.path === "/" ? "1.0" : "0.8"}</priority></url>`).join("\n")}
</urlset>
`,
);

writeFileSync(`${out}/robots.txt`, `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

// Static hosts (GitHub Pages, plain Apache) can't send 301s from config we control here,
// so each old URL gets a tiny page: canonical + meta refresh, which Google treats as a redirect.
const stub = (file: string, path: string, title: string) => {
  const to = canonical(path);
  writeFileSync(
    file,
    `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${title}</title>` +
      `<link rel="canonical" href="${to}"><meta name="robots" content="noindex">` +
      `<meta http-equiv="refresh" content="0; url=${href(path)}"></head>` +
      `<body><a href="${to}">${title}</a></body></html>\n`,
  );
};
for (const p of PAGES) if (p.legacy && p.path !== "/") stub(`${out}/${p.legacy}`, p.path, p.title);
for (const r of REMOVED) {
  mkdirSync(`${out}${r.path}`, { recursive: true });
  stub(`${out}${r.path}/index.html`, r.to, "Moved");
  if (r.legacy) stub(`${out}/${r.legacy}`, r.to, "Moved");
}

// GitHub Pages serves 404.html for unknown paths.
const fallback = `${out}/__spa-fallback.html`;
if (existsSync(fallback)) copyFileSync(fallback, `${out}/404.html`);

console.log(`postbuild: sitemap (${PAGES.length} URLs), robots.txt, legacy redirects`);
}
