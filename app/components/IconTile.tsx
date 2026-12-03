import type { LucideIcon } from "lucide-react";

// Small rounded square holding an icon: the one decorative accent used across cards.
export default function IconTile({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="mb-4 grid size-10 place-items-center rounded-xl transition duration-300 group-hover:scale-110 group-hover:-rotate-6 bg-brand/10 text-brand dark:bg-indigo-500/15 dark:text-indigo-400">
      <Icon className="size-5" />
    </span>
  );
}
