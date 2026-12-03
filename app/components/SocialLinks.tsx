import { SOCIAL } from "../site";

// Brand logos aren't in lucide v1, so they're inlined here.
const ICONS = {
  x: <path fill="currentColor" stroke="none" d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.59l5.24 6.93zM17.61 20.64h2.04L6.49 3.24H4.3z" />,
  facebook: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  instagram: (
    <>
      <rect width="20" height="20" x="2" y="2" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </>
  ),
  linkedin: (
    <>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </>
  ),
};

export default function SocialLinks() {
  return (
    <div className="-ml-2 flex gap-1">
      {(Object.keys(SOCIAL) as (keyof typeof SOCIAL)[]).map((k) => (
        <a key={k} href={SOCIAL[k]} target="_blank" rel="noopener noreferrer" aria-label={k} className="p-2 text-zinc-400 transition hover:text-zinc-900 dark:hover:text-white">
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            {ICONS[k]}
          </svg>
        </a>
      ))}
    </div>
  );
}
