type Step = { title: string; text: React.ReactNode };

// Numbered steps laid out as cards.
export default function Steps({ steps }: { steps: Step[] }) {
  return (
    <ol className={`grid gap-4 md:grid-cols-2 ${steps.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
      {steps.map((s, i) => (
        <li key={s.title} className="rounded-2xl border border-zinc-200 p-6 dark:border-zinc-800">
          <span className="text-xs tabular-nums text-zinc-400">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="mt-3 mb-1.5 text-base font-semibold text-zinc-900 dark:text-white">{s.title}</h3>
          <p className="text-sm leading-6 text-zinc-500 dark:text-zinc-400">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
