// Single source of truth for pages, SEO, navigation and contact details.
// Plain TS (no JSX) so scripts/postbuild.ts can import it with Node directly.

export const SITE_URL = "https://algova.in";
const SITE_NAME = "Algova";

export const GET_STARTED_URL = "/waitlist/";

export const SOCIAL = {
  x: "https://x.com/hialgova",
  facebook: "https://www.facebook.com/hialgova",
  instagram: "https://www.instagram.com/hialgova",
  linkedin: "https://www.linkedin.com/in/hialgova",
};

export const LANGS = ["en", "hi", "mr"] as const;
export type Lang = (typeof LANGS)[number];
export const LANG_NAMES: Record<Lang, string> = { en: "English", hi: "हिन्दी", mr: "मराठी" };
const OG_LOCALE: Record<Lang, string> = { en: "en_IN", hi: "hi_IN", mr: "mr_IN" };

// English lives at /, other languages under /hi/ and /mr/. Links keep the visitor's language.
export const langOf = (pathname: string): Lang => {
  const seg = pathname.split("/")[1];
  return seg === "hi" || seg === "mr" ? seg : "en";
};
// "/hi/about/" -> "/about/"
export const stripLang = (pathname: string) => (langOf(pathname) === "en" ? pathname : pathname.slice(3) || "/");
// "/about/" -> "/hi/about/" (internal paths only)
export const withLang = (to: string, lang: Lang) => (lang === "en" || !to.startsWith("/") ? to : `/${lang}${to}`);

type Text = { label: string; title?: string; description?: string };

type Page = {
  path: string;
  legal?: boolean; // legal pages are never translated: same English text in every language
  t?: Partial<Record<Lang, Text>>;
  file: string; // route module, relative to app/
  legacy?: string; // old .html URL, 301-redirected via _redirects (scripts/postbuild.ts)
  label: string;
  title: string;
  description: string;
};

export const PAGES: Page[] = [
  { path: "/", file: "routes/home.tsx", legacy: "index.html", label: "Home",
    title: "Algova | Automated Algo Trading for Part-Time Income",
    description: "Algova is automated algo trading for everyone. Earn a steady part-time income from the stock market with no trading knowledge required.",
    t: { hi: {label: "होम", title: "Algova | पार्ट-टाइम आय के लिए ऑटोमेटेड एल्गो ट्रेडिंग", description: "Algova सभी के लिए ऑटोमेटेड एल्गो ट्रेडिंग है। बिना ट्रेडिंग ज्ञान के शेयर बाज़ार से नियमित पार्ट-टाइम आय कमाएँ।"}, mr: {label: "होम", title: "Algova | पार्ट-टाइम उत्पन्नासाठी ऑटोमेटेड अल्गो ट्रेडिंग", description: "Algova म्हणजे सर्वांसाठी ऑटोमेटेड अल्गो ट्रेडिंग. ट्रेडिंगचे ज्ञान नसतानाही शेअर बाजारातून नियमित पार्ट-टाइम उत्पन्न मिळवा."} } },
  { path: "/how-it-works", file: "routes/how-it-works.tsx", legacy: "how_it_works.html", label: "How It Works",
    title: "How Algova Works | Connect, Invest, Relax | Algova",
    description: "Connect your broker, invest, and relax while Algova's algorithms trade for you. See our research philosophy and work ethics.",
    t: { hi: {label: "यह कैसे काम करता है", title: "Algova कैसे काम करता है | जुड़ें, निवेश करें, आराम करें | Algova", description: "अपना ब्रोकर जोड़ें, निवेश करें और आराम करें, Algova के एल्गोरिदम आपके लिए ट्रेड करते हैं। हमारी रिसर्च फ़िलॉसफ़ी और कार्य-नीति देखें।"}, mr: {label: "हे कसे काम करते", title: "Algova कसे काम करते | जोडा, गुंतवा, निश्चिंत राहा | Algova", description: "तुमचा ब्रोकर जोडा, गुंतवणूक करा आणि निश्चिंत राहा, Algova चे अल्गोरिदम तुमच्यासाठी ट्रेड करतात. आमचे रिसर्च तत्त्वज्ञान आणि कार्यनीती पाहा."} } },
  { path: "/pricing", file: "routes/pricing.tsx", label: "Pricing",
    title: "Algova Pricing | Coin-Based Trade Fees",
    description: "Algova pricing: individuals pay 1 coin per ₹100 of net profit; businesses pay a flat 10–50 coins per profitable trade. Losing trades are always free.",
    t: { hi: {label: "कीमतें", title: "Algova की कीमतें | कॉइन-आधारित ट्रेड शुल्क", description: "Algova की कीमतें: व्यक्ति हर ₹100 शुद्ध मुनाफ़े पर 1 कॉइन देते हैं; व्यवसाय हर मुनाफ़े वाले ट्रेड पर 10–50 कॉइन। घाटे वाले ट्रेड हमेशा मुफ़्त।"}, mr: {label: "किंमती", title: "Algova च्या किंमती | कॉइनवर आधारित ट्रेड शुल्क", description: "Algova च्या किंमती: व्यक्ती प्रत्येक ₹100 निव्वळ नफ्यावर 1 कॉइन देतात; व्यवसाय प्रत्येक नफ्याच्या ट्रेडवर 10–50 कॉइन. तोट्याचे ट्रेड नेहमी मोफत."} } },
  { path: "/about", file: "routes/about.tsx", legacy: "about.html", label: "About",
    title: "About Algova | Algo Trading for Everyone",
    description: "Algova empowers people to earn financial freedom hassle-free through research-backed, transparent algo trading.",
    t: { hi: {label: "हमारे बारे में", title: "Algova के बारे में | सभी के लिए एल्गो ट्रेडिंग", description: "Algova रिसर्च-आधारित, पारदर्शी एल्गो ट्रेडिंग के ज़रिए लोगों को बिना झंझट आर्थिक आज़ादी पाने में मदद करता है।"}, mr: {label: "आमच्याबद्दल", title: "Algova बद्दल | सर्वांसाठी अल्गो ट्रेडिंग", description: "Algova संशोधनावर आधारित, पारदर्शक अल्गो ट्रेडिंगद्वारे लोकांना त्रासाशिवाय आर्थिक स्वातंत्र्य मिळवण्यास मदत करते."} } },
  { path: "/contact", file: "routes/contact.tsx", legacy: "contact.html", label: "Contact",
    title: "Contact Algova | Send Us a Message",
    description: "Contact Algova for account support, privacy requests, partnerships or security reports using our contact form. Safety tips and quick answers included.",
    t: { hi: {label: "संपर्क", title: "Algova से संपर्क करें | हमें संदेश भेजें", description: "अकाउंट सहायता, प्राइवेसी अनुरोध, पार्टनरशिप या सिक्योरिटी रिपोर्ट के लिए हमारे संपर्क फ़ॉर्म से Algova से संपर्क करें। सुरक्षा सुझाव और त्वरित उत्तर भी शामिल हैं।"}, mr: {label: "संपर्क", title: "Algova शी संपर्क साधा | आम्हाला संदेश पाठवा", description: "अकाउंट सहाय्य, प्रायव्हसी विनंती, भागीदारी किंवा सिक्युरिटी रिपोर्टसाठी आमच्या संपर्क फॉर्मद्वारे Algova शी संपर्क साधा. सुरक्षा टिप्स आणि झटपट उत्तरेही दिली आहेत."} } },
  { path: "/waitlist", file: "routes/waitlist.tsx", legacy: "login.html", label: "Join Waitlist",
    title: "Join the Algova Waitlist | Early Access",
    description: "Join the Algova waitlist for early access to automated algo trading. Share your details and we'll reach out when your spot opens.",
    t: { hi: {label: "वेटलिस्ट जॉइन करें", title: "Algova वेटलिस्ट जॉइन करें | अर्ली एक्सेस", description: "ऑटोमेटेड एल्गो ट्रेडिंग के अर्ली एक्सेस के लिए Algova वेटलिस्ट जॉइन करें। अपनी जानकारी दें, आपकी जगह खुलते ही हम संपर्क करेंगे।"}, mr: {label: "वेटलिस्टमध्ये सामील व्हा", title: "Algova वेटलिस्टमध्ये सामील व्हा | अर्ली ॲक्सेस", description: "ऑटोमेटेड अल्गो ट्रेडिंगच्या अर्ली ॲक्सेससाठी Algova वेटलिस्टमध्ये सामील व्हा. तुमची माहिती द्या, तुमची जागा उघडताच आम्ही संपर्क करू."} } },
  { path: "/faqs", file: "routes/faqs.tsx", legacy: "faqs.html", label: "FAQs",
    title: "FAQs | Algo Trading, Stock Trading & Brokers | Algova",
    description: "Answers to common questions about algo trading, stock trading, brokers and APIs.",
    t: { hi: {label: "सामान्य प्रश्न", title: "सामान्य प्रश्न | एल्गो ट्रेडिंग और ब्रोकर | Algova", description: "एल्गो ट्रेडिंग, स्टॉक ट्रेडिंग, ब्रोकर और API से जुड़े आम सवालों के जवाब।"}, mr: {label: "वारंवार विचारले जाणारे प्रश्न", title: "प्रश्नोत्तरे | अल्गो ट्रेडिंग आणि ब्रोकर | Algova", description: "अल्गो ट्रेडिंग, स्टॉक ट्रेडिंग, ब्रोकर आणि API बद्दलच्या सामान्य प्रश्नांची उत्तरे."} } },
  { path: "/privacy-policy", legal: true, file: "routes/privacy-policy.tsx", legacy: "privacy-policy.html", label: "Privacy Policy",
    title: "Privacy Policy | How Algova Protects Your Data", description: "How Algova collects, uses, shares and protects your personal data, and the rights you have over it.",
    t: { hi: {label: "प्राइवेसी पॉलिसी"}, mr: {label: "गोपनीयता धोरण"} } },
  { path: "/terms-and-conditions", legal: true, file: "routes/terms-and-conditions.tsx", legacy: "terms-conditions.html", label: "Terms & Conditions",
    title: "Terms and Conditions | Using Algova's Website", description: "The terms and conditions that govern your use of the Algova website and services.",
    t: { hi: {label: "नियम और शर्तें"}, mr: {label: "अटी आणि शर्ती"} } },
  { path: "/risk-disclosure", legal: true, file: "routes/risk-disclosure.tsx", label: "Risk Disclosure",
    title: "Risk Disclosure | Algo Trading Risks | Algova",
    description: "Understand the risks of stock market and algorithmic trading before investing with Algova: market, technology, model and liquidity risks.",
    t: { hi: {label: "जोखिम प्रकटीकरण"}, mr: {label: "जोखीम प्रकटीकरण"} } },
  { path: "/disclaimer", legal: true, file: "routes/disclaimer.tsx", legacy: "disclaimer.html", label: "Disclaimers",
    title: "Disclaimer | Not Investment Advice | Algova", description: "Algova website disclaimer: general information only, not investment advice, no guarantee of returns, and external links.",
    t: { hi: {label: "अस्वीकरण"}, mr: {label: "अस्वीकरण"} } },
  { path: "/delete-account", legal: true, file: "routes/delete-account.tsx", label: "Delete Account",
    title: "Delete Your Account | Algova", description: "How to delete your Algova account and data, what is deleted and what is kept.",
    t: { hi: {label: "अकाउंट डिलीट करें"}, mr: {label: "अकाउंट डिलीट करा"} } },
];

// Pages removed on 2026-12-03. Old URLs (clean and legacy .html) get 301s in _redirects from scripts/postbuild.ts.
export const REMOVED = [
  { path: "/what-is-algova", legacy: "what_is_algova.html", to: "/about" },
  { path: "/csr", legacy: "csr.html", to: "/about" },
  { path: "/strat-hunt-program", legacy: "streategy-imp-program.html", to: "/" },
  { path: "/bug-bounty-program", legacy: "bug-bounty-program.html", to: "/contact" },
  { path: "/cookie-policy", to: "/privacy-policy" },
  { path: "/sitemap", legacy: "sitemap.html", to: "/" },
];

const byPath = Object.fromEntries(PAGES.map((p) => [p.path, p]));

// Every page in every language; legal pages included so links never drop the visitor's language.
export const ROUTES = PAGES.flatMap((p) => LANGS.map((lang) => ({ ...p, lang, path: withLang(p.path, lang).replace(/(.)\/$/, "$1") })));

// Prerendered pages live at /<path>/index.html, so hosts serve them with a trailing slash.
// Link to that form directly to skip a redirect and match the canonical URL.
export const href = (path: string) => (path.endsWith("/") ? path : `${path}/`);
export const canonical = (path: string) => SITE_URL + href(path);

export const label = (path: string, lang: Lang) => byPath[path].t?.[lang]?.label ?? byPath[path].label;

const ORGANIZATION = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  legalName: "Algova Investments Ltd.",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logo.png`,
  sameAs: Object.values(SOCIAL),
};

// `pathname` is the URL being rendered, e.g. "/mr/about/".
export function seo(pathname: string) {
  const lang = langOf(pathname);
  const path = stripLang(pathname).replace(/(.)\/$/, "$1");
  const p = byPath[path];
  // Legal pages are English everywhere: point search engines at the English copy.
  const own = p.legal ? "en" : lang;
  const tr = p.t?.[own];
  const title = tr?.title ?? p.title;
  const description = tr?.description ?? p.description;
  const url = canonical(withLang(path, own));
  const image = `${SITE_URL}/logo.png`;
  // Breadcrumbs help Google show "algova.in › Page" in results.
  const breadcrumb =
    path === "/"
      ? ORGANIZATION
      : {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: label("/", own), item: canonical(withLang("/", own)) },
            { "@type": "ListItem", position: 2, name: label(path, own), item: url },
          ],
        };
  const alternates = p.legal
    ? []
    : [
        ...LANGS.map((l) => ({ tagName: "link", rel: "alternate", hrefLang: l, href: canonical(withLang(path, l)) })),
        { tagName: "link", rel: "alternate", hrefLang: "x-default", href: canonical(path) },
      ];
  return [
    { "script:ld+json": breadcrumb },
    { title },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: url },
    ...alternates,
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:locale", content: OG_LOCALE[own] },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: image },
    { property: "og:image:alt", content: "Algova logo" },
    { name: "twitter:card", content: "summary" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
  ];
}

// Paths are English; components add the language prefix (see withLang).
export const NAV = ["/", "/about", "/how-it-works", "/pricing", "/contact"];

export const LINK_GROUPS = [
  { key: "company", paths: ["/", "/about", "/how-it-works", "/pricing", "/waitlist"] },
  { key: "assistance", paths: ["/faqs", "/contact"] },
  { key: "policy", paths: ["/privacy-policy", "/terms-and-conditions", "/risk-disclosure", "/disclaimer"] },
] as const;
