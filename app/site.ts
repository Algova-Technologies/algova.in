// Single source of truth for pages, SEO, navigation and contact details.
// Plain TS (no JSX) so scripts/postbuild.ts can import it with Node directly.

export const SITE_URL = "https://algova.in";
export const SITE_NAME = "Algova";
export const SLOGAN = "Connect. Invest. Relax.";

export const GET_STARTED_URL = "/waitlist/";

export const SOCIAL = {
  x: "https://twitter.com/hialgova",
  facebook: "https://www.facebook.com/hialgova",
  instagram: "https://www.instagram.com/hialgova",
  linkedin: "https://www.linkedin.com/in/hialgova",
};

export type Page = {
  path: string;
  file: string; // route module, relative to app/
  legacy?: string; // old .html URL, redirected by scripts/postbuild.ts
  label: string;
  title: string;
  description: string;
};

export const PAGES: Page[] = [
  { path: "/", file: "routes/home.tsx", legacy: "index.html", label: "Home",
    title: "Algova | Automated Algo Trading for Part-Time Income",
    description: "Algova is automated algo trading for everyone. Earn a steady part-time income from the stock market with no trading knowledge required." },
  { path: "/how-it-works", file: "routes/how-it-works.tsx", legacy: "how_it_works.html", label: "How it Works",
    title: "How Algova Works | Connect, Invest, Relax | Algova",
    description: "Connect your broker, invest, and relax while Algova's algorithms trade for you. See our research philosophy and work ethics." },
  { path: "/about", file: "routes/about.tsx", legacy: "about.html", label: "About",
    title: "About Algova | Algo Trading for Everyone",
    description: "Algova empowers people to earn financial freedom hassle-free through research-backed, transparent algo trading." },
  { path: "/contact", file: "routes/contact.tsx", legacy: "contact.html", label: "Contact",
    title: "Contact Algova | Send Us a Message",
    description: "Contact Algova for account support, privacy requests, partnerships or security reports using our contact form. Safety tips and quick answers included." },
  { path: "/waitlist", file: "routes/waitlist.tsx", legacy: "login.html", label: "Join Waitlist",
    title: "Join the Algova Waitlist | Early Access",
    description: "Join the Algova waitlist for early access to automated algo trading. Share your details and we'll reach out when your spot opens." },
  { path: "/faqs", file: "routes/faqs.tsx", legacy: "faqs.html", label: "FAQ's",
    title: "FAQs | Algo Trading, Stock Trading & Brokers | Algova",
    description: "Answers to common questions about algo trading, stock trading, brokers and APIs." },
  { path: "/privacy-policy", file: "routes/privacy-policy.tsx", legacy: "privacy-policy.html", label: "Privacy Policy",
    title: "Privacy Policy | How Algova Protects Your Data", description: "How Algova collects, uses, shares and protects your personal data, and the rights you have over it." },
  { path: "/terms-and-conditions", file: "routes/terms-and-conditions.tsx", legacy: "terms-conditions.html", label: "Terms & Conditions",
    title: "Terms and Conditions | Using Algova's Website", description: "The terms and conditions that govern your use of the Algova website and services." },
  { path: "/risk-disclosure", file: "routes/risk-disclosure.tsx", label: "Risk Disclosure",
    title: "Risk Disclosure | Algo Trading Risks | Algova",
    description: "Understand the risks of stock market and algorithmic trading before investing with Algova: market, technology, model and liquidity risks." },
  { path: "/disclaimer", file: "routes/disclaimer.tsx", legacy: "disclaimer.html", label: "Disclaimers",
    title: "Disclaimer | Not Investment Advice | Algova", description: "Algova website disclaimer: general information only, not investment advice, no guarantee of returns, and external links." },
];

// Pages removed on 2026-12-03. Old URLs (clean and legacy .html) get redirect stubs from scripts/postbuild.ts.
export const REMOVED = [
  { path: "/what-is-algova", legacy: "what_is_algova.html", to: "/about" },
  { path: "/csr", legacy: "csr.html", to: "/about" },
  { path: "/strat-hunt-program", legacy: "streategy-imp-program.html", to: "/" },
  { path: "/bug-bounty-program", legacy: "bug-bounty-program.html", to: "/contact" },
  { path: "/cookie-policy", to: "/privacy-policy" },
  { path: "/sitemap", legacy: "sitemap.html", to: "/" },
];

const byPath = Object.fromEntries(PAGES.map((p) => [p.path, p]));

// Prerendered pages live at /<path>/index.html, so hosts serve them with a trailing slash.
// Link to that form directly to skip a redirect and match the canonical URL.
export const href = (path: string) => (path === "/" ? "/" : `${path}/`);
export const canonical = (path: string) => SITE_URL + href(path);

export const ORGANIZATION = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  legalName: "Algova Investments Ltd.",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logo.png`,
  sameAs: Object.values(SOCIAL),
};

export function seo(path: string) {
  const p = byPath[path];
  const url = canonical(path);
  const image = `${SITE_URL}/logo.png`;
  // Breadcrumbs help Google show "algova.in › Page" in results.
  const breadcrumb =
    path === "/"
      ? ORGANIZATION
      : {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: canonical("/") },
            { "@type": "ListItem", position: 2, name: p.label, item: url },
          ],
        };
  return [
    { "script:ld+json": breadcrumb },
    { title: p.title },
    { name: "description", content: p.description },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:locale", content: "en_IN" },
    { property: "og:title", content: p.title },
    { property: "og:description", content: p.description },
    { property: "og:url", content: url },
    { property: "og:image", content: image },
    { property: "og:image:alt", content: "Algova logo" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: p.title },
    { name: "twitter:description", content: p.description },
    { name: "twitter:image", content: image },
  ];
}

const pick = (...paths: string[]) => paths.map((path) => ({ to: href(path), label: byPath[path].label }));

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/about/", label: "About" },
  { to: "/how-it-works/", label: "How it Works?" },
  { to: "/contact/", label: "Contact" },
];

export const LINK_GROUPS = [
  { title: "Company", links: pick("/", "/about", "/how-it-works", "/waitlist") },
  { title: "Assistance", links: pick("/faqs", "/contact") },
  { title: "Policy", links: pick("/privacy-policy", "/terms-and-conditions", "/risk-disclosure", "/disclaimer") },
];
