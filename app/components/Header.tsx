import { Languages, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router";
import { GET_STARTED_URL, LANG_NAMES, LANGS, NAV, href, label, stripLang, withLang, type Lang } from "../site";
import { useLang, useT } from "../i18n";
import COMMON from "../content/common";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-full px-3 py-1.5 text-sm transition ${
    isActive ? "text-zinc-900 dark:text-white" : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
  }`;

// Native <select> styled as a pill: keyboard and mobile pickers for free.
function LangSwitch({ className = "" }: { className?: string }) {
  const lang = useLang();
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const t = useT(COMMON).nav;
  return (
    <label className={`relative flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-sm text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white ${className}`}>
      <Languages className="size-4" />
      <span>{LANG_NAMES[lang]}</span>
      <select
        aria-label={t.language}
        value={lang}
        onChange={(e) => navigate(withLang(stripLang(pathname), e.target.value as Lang) + hash)}
        className="absolute inset-0 cursor-pointer opacity-0"
      >
        {LANGS.map((l) => <option key={l} value={l}>{LANG_NAMES[l]}</option>)}
      </select>
    </label>
  );
}

export default function Header() {
  const lang = useLang();
  const t = useT(COMMON).nav;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open
          ? "border-zinc-200/70 bg-white/80 backdrop-blur-xl dark:border-zinc-800/70 dark:bg-zinc-950/80"
          : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV.map((p) => (
            <NavLink key={p} to={href(withLang(p, lang))} end className={linkClass} prefetch="intent">
              {p === "/how-it-works" ? t.how : label(p, lang)}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LangSwitch className="hidden sm:flex" />
          <ThemeToggle />
          <Link
            to={withLang(GET_STARTED_URL, lang)}
            className="hidden rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700 sm:block dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            {t.join}
          </Link>
          <button
            type="button"
            className="grid size-9 place-items-center rounded-full text-zinc-700 lg:hidden dark:text-zinc-200"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.closeMenu : t.openMenu}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="flex flex-col gap-1 border-t border-zinc-200/70 px-5 py-4 lg:hidden dark:border-zinc-800/70">
          {NAV.map((p) => (
            <NavLink key={p} to={href(withLang(p, lang))} end className={({ isActive }) => `${linkClass({ isActive })} py-2 text-base`}>
              {p === "/how-it-works" ? t.how : label(p, lang)}
            </NavLink>
          ))}
          <LangSwitch className="self-start sm:hidden" />
          <Link to={withLang(GET_STARTED_URL, lang)} className="mt-2 rounded-full bg-zinc-900 px-4 py-2.5 text-center text-sm font-medium text-white dark:bg-white dark:text-zinc-900">
            {t.join}
          </Link>
        </nav>
      )}
    </header>
  );
}
