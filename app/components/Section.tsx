type Props = { id?: string; title?: string; subtitle?: string; className?: string; children: React.ReactNode };

export default function Section({ id, title, subtitle, className = "", children }: Props) {
  return (
    <section id={id} className={`scroll-mt-20 px-5 py-14 md:py-24 ${className}`}>
      <div className="mx-auto max-w-6xl">
        {title && (
          <header className="mx-auto mb-12 max-w-2xl text-center md:mb-14">
            <h2 className="text-sm font-medium text-brand dark:text-indigo-400">{title}</h2>
            {subtitle && (
              <p className="mt-3 text-2xl font-semibold tracking-tight text-balance sm:text-3xl text-zinc-900 md:text-4xl dark:text-white">{subtitle}</p>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
