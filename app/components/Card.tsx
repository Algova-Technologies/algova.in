import type { LucideIcon } from "lucide-react";
import IconTile from "./IconTile";

type Props = { title: string; icon?: LucideIcon; className?: string; children?: React.ReactNode };

// Bordered card that lifts and glows on hover. Pure Tailwind, no images.
export default function Card({ title, icon, className = "", children }: Props) {
  return (
    <div
      className={`group relative h-full overflow-hidden rounded-2xl border border-zinc-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-xl hover:shadow-brand/5 dark:border-zinc-800 dark:bg-zinc-900/40 dark:hover:border-indigo-500/30 ${className}`}
    >
      <span aria-hidden className="pointer-events-none absolute -top-20 -right-20 size-48 rounded-full bg-brand/10 opacity-0 blur-3xl transition duration-500 group-hover:opacity-100 dark:bg-indigo-500/20" />
      {icon && <IconTile icon={icon} />}
      <h3 className="mb-2 text-base font-semibold text-zinc-900 dark:text-white">{title}</h3>
      <div className="text-sm leading-6 text-zinc-500 dark:text-zinc-400">{children}</div>
    </div>
  );
}
