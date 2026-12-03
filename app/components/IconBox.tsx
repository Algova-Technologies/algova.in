import type { LucideIcon } from "lucide-react";
import IconTile from "./IconTile";

// Heading + paragraph, optionally with an icon tile above.
export default function IconBox({ icon, title, children }: { icon?: LucideIcon; title: string; children?: React.ReactNode }) {
  return (
    <div>
      {icon && <IconTile icon={icon} />}
      <h4 className="mb-1.5 text-base font-semibold text-zinc-900 dark:text-white">{title}</h4>
      {children && <div className="text-sm leading-6 text-zinc-500 dark:text-zinc-400">{children}</div>}
    </div>
  );
}
