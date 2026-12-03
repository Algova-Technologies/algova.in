import { useEffect, useState } from "react";
import {
  Bot, Brain, ChartLine, Check, Coffee, Download, Eye, FileText, Gauge, Gift, IndianRupee, Landmark, Microscope, Plug,
  Radio, ShieldCheck, Smartphone, Timer, UserPlus, Wallet, Zap, type LucideIcon,
} from "lucide-react";
import Card from "../components/Card";
import Faq, { faqLd } from "../components/Faq";
import PageHero from "../components/PageHero";
import { CtaGlow, CtaMarquee, CtaStrip, CtaTiles } from "../components/WaitlistCta";
import Section from "../components/Section";
import { langOf, seo } from "../site";
import { useT } from "../i18n";
import TEXT from "../content/how-it-works";

export const meta = ({ location }: { location: { pathname: string } }) => [...seo(location.pathname), faqLd(TEXT[langOf(location.pathname)].faq.items)];

// Icons pair with the text arrays in content/how-it-works.ts by position.
const STEP_ICONS: { icon: LucideIcon; items: LucideIcon[] }[] = [
  { icon: Plug, items: [Download, UserPlus, Plug] },
  { icon: IndianRupee, items: [Landmark, Wallet, ChartLine] },
  { icon: Coffee, items: [Bot, Gift, FileText] },
];
const PIPELINE_ICONS = [Radio, Brain, ShieldCheck, Zap];
const NEED_ICONS = [Smartphone, Landmark, Wallet, Timer];

const AUTO_MS = 5000;

export default function HowItWorks() {
  const t = useT(TEXT);
  const STEPS = t.steps.items.map((s, i) => ({ ...s, icon: STEP_ICONS[i].icon, items: s.items.map((x, j) => [STEP_ICONS[i].items[j], x] as const) }));
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true); // auto-advance until the visitor picks a step

  useEffect(() => {
    if (!auto) return;
    const timer = setTimeout(() => setActive((a) => (a + 1) % STEPS.length), AUTO_MS);
    return () => clearTimeout(timer);
  }, [active, auto]);

  // Auto-advancing content must not move for visitors who asked for reduced motion (WCAG 2.2.2).
  useEffect(() => { if (matchMedia("(prefers-reduced-motion: reduce)").matches) setAuto(false); }, []);

  const pick = (i: number) => (setActive(i), setAuto(false));
  // ARIA tabs pattern: arrows, Home and End move between tabs.
  const onKey = (e: React.KeyboardEvent) => {
    const n = STEPS.length;
    const i = { ArrowRight: active + 1, ArrowLeft: active - 1 + n, Home: 0, End: n - 1 }[e.key];
    if (i === undefined) return;
    e.preventDefault();
    pick(i % n);
    document.getElementById(`tab-${i % n}`)?.focus();
  };

  return (
    <>
      <PageHero title={t.hero.title} subtitle={t.hero.subtitle} />

      <Section title={t.steps.title} subtitle={t.steps.subtitle} className="pt-4 md:pt-6">
        <div role="tablist" aria-label={t.steps.tablist} onKeyDown={onKey} className="relative mx-auto mb-10 grid max-w-3xl grid-cols-3 gap-3">
          <span aria-hidden className="absolute top-7 right-[16.66%] left-[16.66%] -z-10 h-0.5 bg-zinc-200 dark:bg-zinc-800">
            <span className="block h-full bg-brand transition-all duration-500 dark:bg-indigo-400" style={{ width: `${(active / (STEPS.length - 1)) * 100}%` }} />
          </span>
          {STEPS.map(({ icon: Icon, title }, i) => {
            const on = i === active;
            return (
              <button
                key={i}
                role="tab"
                id={`tab-${i}`}
                type="button"
                aria-selected={on}
                tabIndex={on ? 0 : -1}
                aria-controls={`panel-${i}`}
                onClick={() => pick(i)}
                className="group flex flex-col items-center gap-3 rounded-2xl p-2 outline-none focus-visible:ring-4 focus-visible:ring-brand/20"
              >
                <span
                  className={`relative grid size-14 place-items-center rounded-2xl border-2 transition duration-300 group-hover:scale-110 ${
                    on ? "border-brand bg-brand text-white shadow-lg shadow-brand/30 dark:border-indigo-400 dark:bg-indigo-500"
                    : i < active ? "border-brand bg-white text-brand dark:border-indigo-400 dark:bg-zinc-950 dark:text-indigo-400"
                    : "border-zinc-200 bg-white text-zinc-400 dark:border-zinc-800 dark:bg-zinc-950"
                  }`}
                >
                  {i < active ? <Check className="size-6" /> : <Icon className="size-6" />}
                  {on && <span className="absolute inset-0 animate-ping rounded-2xl border-2 border-brand/40 [animation-iteration-count:1]" />}
                </span>
                <span className={`text-sm font-semibold ${on ? "text-zinc-900 dark:text-white" : "text-zinc-500"}`}>
                  {i + 1}. {title}
                </span>
                {auto && on && (
                  <span aria-hidden className="h-0.5 w-12 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                    <span key={active} className="block h-full origin-left animate-[grow_5s_linear] bg-brand dark:bg-indigo-400" />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {STEPS.map((s, i) => (
          <div key={i} role="tabpanel" id={`panel-${i}`} aria-labelledby={`tab-${i}`} hidden={i !== active}>
            <div className="mx-auto grid max-w-5xl animate-[rise_.5s_ease-out] items-center gap-8 overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 shadow-xl shadow-brand/5 md:grid-cols-[3fr_2fr] md:p-10 dark:border-zinc-800 dark:bg-zinc-900/60">
              <div>
                <p className="text-sm font-medium text-brand dark:text-indigo-400">{t.steps.of(i + 1, STEPS.length)}</p>
                <h3 className="mt-1 text-2xl font-semibold md:text-3xl tracking-tight text-zinc-900 dark:text-white">{s.title}</h3>
                <p className="mt-2 text-zinc-500 dark:text-zinc-400">{s.tagline}</p>
                <ul className="mt-6 space-y-3">
                  {s.items.map(([Icon, text], j) => (
                    <li
                      key={text}
                      className="group flex animate-[rise_.5s_ease-out_both] items-center gap-4 rounded-2xl border border-zinc-200 p-3 transition hover:translate-x-1 hover:border-brand/30 dark:border-zinc-800"
                      style={{ animationDelay: `${j * 0.1}s` }}
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand transition group-hover:scale-110 group-hover:-rotate-6 dark:bg-indigo-500/15 dark:text-indigo-400">
                        <Icon className="size-5" />
                      </span>
                      <span className="text-sm text-zinc-700 dark:text-zinc-300">{text}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <StepVisual step={i} />
            </div>
          </div>
        ))}
      </Section>

      <CtaStrip text={t.strip.text} sub={t.strip.sub} />

      <Section title={t.pipeline.title} subtitle={t.pipeline.subtitle}>
        <ol className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <span aria-hidden className="absolute top-8 right-[12.5%] left-[12.5%] hidden h-0.5 overflow-hidden bg-zinc-200 lg:block dark:bg-zinc-800">
            <span className="block h-full w-1/3 animate-[flow_2.5s_linear_infinite] bg-linear-to-r from-transparent via-brand to-transparent" />
          </span>
          {t.pipeline.items.map(([title, text], i) => [PIPELINE_ICONS[i], title, text] as const).map(([Icon, title, text], i) => (
            <li key={title} className="group relative text-center">
              <span className="relative mx-auto grid size-16 place-items-center rounded-2xl border border-zinc-200 bg-white text-brand shadow-sm transition duration-300 group-hover:-translate-y-1 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-brand/20 dark:border-zinc-800 dark:bg-zinc-900 dark:text-indigo-400">
                <Icon className="size-7" />
                <span className="absolute -top-2 -right-2 grid size-6 place-items-center rounded-full bg-brand text-xs font-semibold text-white dark:bg-indigo-500">{i + 1}</span>
              </span>
              <h3 className="mt-5 mb-2 text-lg font-semibold text-zinc-900 dark:text-white">{title}</h3>
              <p className="text-sm leading-6 text-zinc-500 dark:text-zinc-400">{text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <CtaGlow title={t.glow.title} text={t.glow.text} />

      <Section title={t.needs.title} subtitle={t.needs.subtitle}>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.needs.items.map(([title, text], i) => <Card key={title} icon={NEED_ICONS[i]} title={title}>{text}</Card>)}
        </div>
      </Section>

      <CtaTiles title={t.tiles} />

      <Section title={t.ethics.title} subtitle={t.ethics.subtitle}>
        <div className="grid gap-6 md:grid-cols-3">
          <Card icon={Microscope} title={t.ethics.research.title}>
            <dl className="space-y-3">
              {t.ethics.research.items.map(([term, def]) => (
                <div key={term}><dt className="font-semibold text-zinc-700 dark:text-zinc-200">{term}</dt><dd>{def}</dd></div>
              ))}
            </dl>
          </Card>
          <Card icon={Gauge} title={t.ethics.performance.title}>
            <p className="mb-3">{t.ethics.performance.paras[0]}</p>
            <p>{t.ethics.performance.paras[1]}</p>
          </Card>
          <Card icon={Eye} title={t.ethics.transparency.title}>
            <p className="mb-3">{t.ethics.transparency.paras[0]}</p>
            <p>{t.ethics.transparency.paras[1]}</p>
          </Card>
        </div>
      </Section>

      <CtaMarquee />

      <Section title={t.faq.title} subtitle={t.faq.subtitle}>
        <div className="mx-auto max-w-3xl"><Faq items={t.faq.items} /></div>
      </Section>
    </>
  );
}

// Small app-style mock per step, pure Tailwind. Illustrative only: shows no amounts or returns.
function StepVisual({ step }: { step: number }) {
  const t = useT(TEXT).visual;
  const frame = "relative mx-auto w-full max-w-64 rounded-[2rem] border-4 border-zinc-900 bg-zinc-50 p-4 shadow-2xl dark:border-zinc-700 dark:bg-zinc-950";
  const row = "flex items-center gap-3 rounded-xl bg-white p-3 text-xs text-zinc-700 shadow-sm dark:bg-zinc-900 dark:text-zinc-300";
  return (
    <div aria-hidden className="relative">
      <div className="absolute inset-6 -z-10 rounded-full bg-brand/20 blur-3xl" />
      <div className={`${frame} animate-float`}>
        <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-zinc-300 dark:bg-zinc-700" />
        {step === 0 && (
          <div className="space-y-2">
            <p className="mb-3 text-sm font-semibold text-zinc-900 dark:text-white">{t.connect}</p>
            {t.connectRows.map((r, i) => (
              <div key={r} className={`${row} animate-[rise_.5s_ease-out_both]`} style={{ animationDelay: `${0.3 + i * 0.4}s` }}>
                <Check className="size-4 text-emerald-500" /> {r}
              </div>
            ))}
          </div>
        )}
        {step === 1 && (
          <div className="space-y-3">
            <p className="text-sm font-semibold text-zinc-900 dark:text-white">{t.account}</p>
            <div className={row}><Landmark className="size-4 text-brand" /> {t.funds}</div>
            <div className="rounded-xl bg-white p-3 shadow-sm dark:bg-zinc-900">
              <p className="mb-2 text-xs text-zinc-500">{t.reflected}</p>
              <div className="h-2 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                <div className="h-full origin-left animate-[grow_1.5s_ease-out_both] rounded-full bg-linear-to-r from-brand to-indigo-400" />
              </div>
            </div>
            <div className={row}><ShieldCheck className="size-4 text-emerald-500" /> {t.synced}</div>
          </div>
        )}
        {step === 2 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-zinc-900 dark:text-white">{t.today}</p>
              <span className="flex items-center gap-1.5 text-[10px] font-medium text-emerald-600">
                <span className="size-1.5 animate-ping rounded-full bg-emerald-500" /> {t.live}
              </span>
            </div>
            <div className="flex h-20 items-end gap-1.5 rounded-xl bg-white p-3 shadow-sm dark:bg-zinc-900">
              {[40, 70, 55, 85, 60, 90].map((h, i) => (
                <span key={i} className="flex-1 origin-bottom animate-bar rounded-t bg-linear-to-t from-brand to-indigo-400" style={{ height: `${h}%`, animationDelay: `${i * 0.2}s` }} />
              ))}
            </div>
            <div className={row}><FileText className="size-4 text-brand" /> {t.report}</div>
          </div>
        )}
      </div>
    </div>
  );
}
