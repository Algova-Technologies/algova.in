import { Check } from "lucide-react";

type Item = { title?: string; text: React.ReactNode };

export default function CheckList({ items, className = "" }: { items: Item[]; className?: string }) {
  return (
    <ul className={`space-y-4 ${className}`}>
      {items.map((it, i) => (
        <li key={i} className="flex gap-3">
          <Check className="mt-0.5 size-4 shrink-0 text-brand dark:text-indigo-400" />
          <div className="text-sm leading-6">
            {it.title && <span className="font-medium text-zinc-900 dark:text-zinc-100">{it.title} </span>}
            <span className="text-zinc-500 dark:text-zinc-400">{it.text}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}
