import type { LucideIcon } from "lucide-react";

// Compact row: icon + short title.
export default function FeatureBox({ icon: Icon, title }: { icon: LucideIcon; title: string }) {
  return (
    <div className="group flex h-full items-center gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-3.5 transition duration-300 hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-lg hover:shadow-brand/5 dark:border-zinc-800 dark:bg-zinc-900/40 dark:hover:border-indigo-500/30">
      <Icon className="size-5 shrink-0 text-brand transition group-hover:scale-110 dark:text-indigo-400" />
      <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{title}</h3>
    </div>
  );
}
