import { CtaStrip } from "./WaitlistCta";
export type Clause = { title: string; body: React.ReactNode };

type Props = {
  title: string;
  updated: string;
  intro: React.ReactNode;
  summary?: string[]; // plain-language key points shown above the document
  clauses: Clause[];
};

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Long-form legal document: large numbered headings and small body text. Plain HTML children are styled here.
export default function Legal({ title, updated, intro, summary, clauses }: Props) {

  return (
    <div lang="en" className="mx-auto max-w-6xl px-5 pt-32 pb-16">
      <header className="mb-10 border-b border-zinc-200 pb-8 dark:border-zinc-700">
        <p className="mb-2 text-sm font-medium text-brand dark:text-indigo-400">Legal</p>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl md:text-5xl dark:text-white">{title}</h1>
        <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">
          Last updated: <time>{updated}</time> &nbsp;·&nbsp; Applies to algova.in and the Algova app
        </p>
      </header>

        <article
          className="min-w-0 text-sm leading-7 text-zinc-600 dark:text-zinc-400
            [&_a]:text-brand [&_a]:underline [&_a]:underline-offset-2
            [&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-zinc-800 dark:[&_h3]:text-zinc-200
            [&_li]:mb-1.5 [&_ol]:mb-4 [&_ol]:list-[lower-alpha] [&_ol]:pl-6 [&_p]:mb-3
            [&_strong]:font-semibold [&_strong]:text-zinc-800 dark:[&_strong]:text-zinc-200
            [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-6"
        >
          <div className="mb-8 text-[15px] leading-7">{intro}</div>

          {summary && (
            <section aria-label="Key points" className="mb-10 rounded-2xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
              <h2 className="mb-3 text-base font-semibold text-zinc-900 dark:text-white">Key points at a glance</h2>
              <ul className="!mb-0">
                {summary.map((s) => <li key={s}>{s}</li>)}
              </ul>
              <p className="!mt-3 !mb-0 text-xs text-zinc-500">
                This summary is for convenience only. The full text below governs in the event of any inconsistency.
              </p>
            </section>
          )}

          {clauses.map((c, i) => (
            <section key={c.title} id={slug(c.title)} className="scroll-mt-28 border-t border-zinc-100 pt-8 pb-4 first:border-0 first:pt-0 dark:border-zinc-800">
              <h2 className="mb-4 flex gap-3 text-xl font-semibold tracking-tight text-zinc-900 md:text-2xl dark:text-white">
                <span className="text-zinc-400">{i + 1}.</span>
                {c.title}
              </h2>
              {c.body}
            </section>
          ))}
      </article>
      <CtaStrip text="Questions answered? Join the waitlist." sub="Early access and free joining coins for early members." />
    </div>
  );
}
