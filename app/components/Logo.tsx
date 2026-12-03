import { Link } from "react-router";

export default function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2" aria-label="Algova home">
      <img src="/logo.png" alt="" width={32} height={27} className="w-8" />
      <span className="flex flex-col leading-none">
        <span className="flex items-center gap-2">
          <span className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-white">Algova</span>
          <span className="rounded-full border border-zinc-200 px-1.5 py-0.5 text-[10px] font-medium tracking-wide text-zinc-500 uppercase dark:border-zinc-700 dark:text-zinc-400">
            Beta
          </span>
        </span>
        <span className="mt-1 text-xs font-medium text-brand dark:text-indigo-400">Connect. Invest. Relax.</span>
      </span>
    </Link>
  );
}
