type Props = { title: string; subtitle?: React.ReactNode; children?: React.ReactNode };

// Hero at the top of every inner page.
export default function PageHero({ title, subtitle, children }: Props) {
  return (
    <section className="hero-bg px-5 pt-36 pb-16 text-center md:pt-44 md:pb-20">
      <div className="mx-auto max-w-3xl">
        {children && <div className="mb-6">{children}</div>}
        <h1 className="text-3xl font-semibold tracking-tight text-balance text-zinc-900 sm:text-4xl md:text-6xl dark:text-white">{title}</h1>
        {subtitle && <div className="mt-5 space-y-2 text-base md:text-lg text-pretty text-zinc-500 dark:text-zinc-400">{subtitle}</div>}
      </div>
    </section>
  );
}
