import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { useT } from "../i18n";
import COMMON from "../content/common";

export default function BackToTop() {
  const t = useT(COMMON);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label={t.backToTop}
      onClick={() => window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
      className={`fixed right-5 bottom-5 z-40 grid size-10 place-items-center rounded-full border border-zinc-200 bg-white/90 text-zinc-700 shadow-sm backdrop-blur transition hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-300 ${
        show ? "opacity-100" : "pointer-events-none invisible opacity-0"
      }`}
    >
      <ArrowUp className="size-4" />
    </button>
  );
}
