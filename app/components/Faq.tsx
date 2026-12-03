import { Plus } from "lucide-react";

export type QA = [question: string, answer: string];

// Accordion built on native <details>: works without JS and is fully crawlable.
export default function Faq({ items, title }: { items: QA[]; title?: string }) {
  return (
    <div>
      {title && <h3 className="mb-2 text-base font-semibold text-zinc-900 dark:text-white">{title}</h3>}
      {items.map(([q, a]) => (
        <details key={q} className="group border-b border-zinc-200 dark:border-zinc-800">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-sm font-medium text-zinc-900 dark:text-zinc-100 [&::-webkit-details-marker]:hidden">
            {q}
            <Plus className="size-4 shrink-0 text-zinc-400 transition group-open:rotate-45" />
          </summary>
          <p className="pb-5 text-sm leading-6 text-zinc-500 dark:text-zinc-400">{a}</p>
        </details>
      ))}
    </div>
  );
}

// FAQPage structured data so Google can show questions as rich results.
export const faqLd = (items: QA[]) => ({
  "script:ld+json": {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  },
});
