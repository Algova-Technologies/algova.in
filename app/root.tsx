import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import type { Route } from "./+types/root";
import "./app.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import PageHero from "./components/PageHero";
import Button from "./components/Button";
import CallToAction from "./components/CallToAction";
import ContactCards from "./components/ContactCards";
import { useLang, useT } from "./i18n";
import COMMON from "./content/common";

export const links: Route.LinksFunction = () => [
  { rel: "icon", href: "/favicon.png" },
  { rel: "apple-touch-icon", href: "/logo.png" },
  { rel: "preload", href: "/fonts/poppins-400.woff2", as: "font", type: "font/woff2", crossOrigin: "anonymous" },
];

// Runs before paint so a saved dark theme doesn't flash light.
const themeScript = `try{if(localStorage.theme==="dark")document.documentElement.classList.add("dark")}catch(e){}`;

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={useLang()} suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta name="theme-color" content="#ffffff" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <Meta />
        <Links />
      </head>
      <body className="bg-white text-base text-zinc-600 antialiased dark:bg-zinc-950 dark:text-zinc-400">
        <a href="#main" className="sr-only z-[60] rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3 dark:bg-white dark:text-zinc-900">
          {useT(COMMON).skip}
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
          <CallToAction />
          <ContactCards />
        </main>
        <Footer />
        <BackToTop />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const t = useT(COMMON).error;
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  if (!notFound) console.error(error);
  return (
    <>
      <title>{notFound ? t.notFoundTitle : t.errorTitle}</title>
      <meta name="robots" content="noindex" />
      <PageHero title={notFound ? "404" : t.wrong} subtitle={notFound ? t.notFound : t.retry}>
        <Button to="/">{t.home}</Button>
      </PageHero>
    </>
  );
}
