import { useEffect, useState } from "react";
import {
  Bot, Brain, ChartLine, Check, Coffee, Download, Eye, FileText, Gauge, Gift, IndianRupee, Landmark, Microscope, Plug,
  Radio, ShieldCheck, Smartphone, Timer, UserPlus, Wallet, Zap, type LucideIcon,
} from "lucide-react";
import Card from "../components/Card";
import Faq, { faqLd, type QA } from "../components/Faq";
import PageHero from "../components/PageHero";
import { CtaGlow, CtaMarquee, CtaStrip, CtaTiles } from "../components/WaitlistCta";
import Section from "../components/Section";
import { seo } from "../site";

const FAQ: QA[] = [
  ["Which device do I need?", "The Algova app is available for Android smartphones. You'll also need an active demat and trading account with a supported stock broker."],
  ["Does Algova hold my money?", "No. You invest by adding funds to your own broker account. Algova only places trades through your broker; your money never moves to Algova."],
  ["Can I stop trading at any time?", "Yes. You stay in control of your broker account and can pause Algova or withdraw funds through your broker whenever you choose, subject to your broker's settlement rules."],
  ["How will I know what Algova is doing?", "Every trade appears in the app, along with the active strategy and your performance. You also get daily, weekly and monthly reports."],
];

export const meta = () => [...seo("/how-it-works"), faqLd(FAQ)];

type Item = [LucideIcon, string];
const STEPS: { icon: LucideIcon; title: string; tagline: string; items: Item[] }[] = [
  {
    icon: Plug,
    title: "Connect",
    tagline: "Set up in a few minutes",
    items: [
      [Download, "Download the Algova Android app."],
      [UserPlus, "Sign up and create your account."],
      [Plug, "Connect your stock broker account to Algova securely."],
    ],
  },
  {
    icon: IndianRupee,
    title: "Invest",
    tagline: "Your money stays with your broker",
    items: [
      [Landmark, "Fill in your broker details after signing up."],
      [Wallet, "Add the amount you want to invest to your broker account."],
      [ChartLine, "Your investment starts reflecting in the Algova app."],
    ],
  },
  {
    icon: Coffee,
    title: "Relax",
    tagline: "Algorithms do the work",
    items: [
      [Bot, "Algova takes care of your trades with research-backed algorithms."],
      [Gift, "Enjoy 3 months of free service with the joining coupon."],
      [FileText, "Follow every trade, report and result in the app."],
    ],
  },
];

const PIPELINE: Item[] = [
  [Radio, "Market data"],
  [Brain, "Signal generation"],
  [ShieldCheck, "Risk checks"],
  [Zap, "Execution & reporting"],
];
const PIPELINE_TEXT = [
  "Live prices are streamed from multiple data providers into Algova's trading engine.",
  "Research-backed algorithms scan the data for opportunities that match backtested rules.",
  "Every potential trade passes position-size and risk-limit checks before an order is allowed.",
  "Orders are placed through your broker's API in fractions of a second and recorded in your reports.",
];

const NEEDS: [LucideIcon, string, string][] = [
  [Smartphone, "An Android smartphone", "To install the Algova app and follow your trades."],
  [Landmark, "A demat & trading account", "With a supported stock broker, with KYC completed."],
  [Wallet, "Investment capital", "Added to your own broker account; you decide how much."],
  [Timer, "A few minutes", "Sign up, connect your broker, and Algova takes it from there."],
];

const AUTO_MS = 5000;

export default function HowItWorks() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true); // auto-advance until the visitor picks a step

  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % STEPS.length), AUTO_MS);
    return () => clearTimeout(t);
  }, [active, auto]);

  const pick = (i: number) => (setActive(i), setAuto(false));

  return (
    <>
      <PageHero title="How Algova Works?" subtitle="Your hunt for buy/sell recommendations ends here." />

      <Section title="How it Works?" subtitle="Three steps from sign-up to stress-free trading" className="pt-4 md:pt-6">
        <div role="tablist" aria-label="Steps" className="relative mx-auto mb-10 grid max-w-3xl grid-cols-3 gap-3">
          <span aria-hidden className="absolute top-7 right-[16.66%] left-[16.66%] -z-10 h-0.5 bg-zinc-200 dark:bg-zinc-800">
            <span className="block h-full bg-brand transition-all duration-500 dark:bg-indigo-400" style={{ width: `${(active / (STEPS.length - 1)) * 100}%` }} />
          </span>
          {STEPS.map(({ icon: Icon, title }, i) => {
            const on = i === active;
            return (
              <button
                key={title}
                role="tab"
                id={`tab-${i}`}
                aria-selected={on}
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
          <div key={s.title} role="tabpanel" id={`panel-${i}`} aria-labelledby={`tab-${i}`} hidden={i !== active}>
            <div className="mx-auto grid max-w-5xl animate-[rise_.5s_ease-out] items-center gap-8 overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 shadow-xl shadow-brand/5 md:grid-cols-[3fr_2fr] md:p-10 dark:border-zinc-800 dark:bg-zinc-900/60">
              <div>
                <p className="text-sm font-medium text-brand dark:text-indigo-400">Step {i + 1} of {STEPS.length}</p>
                <h3 className="mt-1 text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white">{s.title}</h3>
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

      <CtaStrip text="Three steps. Start with step zero: the waitlist." sub="We'll guide you through connecting your broker." />

      <Section title="Behind the Scenes" subtitle="What happens every trading day">
        <ol className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <span aria-hidden className="absolute top-8 right-[12.5%] left-[12.5%] hidden h-0.5 overflow-hidden bg-zinc-200 lg:block dark:bg-zinc-800">
            <span className="block h-full w-1/3 animate-[flow_2.5s_linear_infinite] bg-linear-to-r from-transparent via-brand to-transparent" />
          </span>
          {PIPELINE.map(([Icon, title], i) => (
            <li key={title} className="group relative text-center">
              <span className="relative mx-auto grid size-16 place-items-center rounded-2xl border border-zinc-200 bg-white text-brand shadow-sm transition duration-300 group-hover:-translate-y-1 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-brand/20 dark:border-zinc-800 dark:bg-zinc-900 dark:text-indigo-400">
                <Icon className="size-7" />
                <span className="absolute -top-2 -right-2 grid size-6 place-items-center rounded-full bg-brand text-xs font-semibold text-white dark:bg-indigo-500">{i + 1}</span>
              </span>
              <h3 className="mt-5 mb-2 text-base font-semibold text-zinc-900 dark:text-white">{title}</h3>
              <p className="text-sm leading-6 text-zinc-500 dark:text-zinc-400">{PIPELINE_TEXT[i]}</p>
            </li>
          ))}
        </ol>
      </Section>

      <CtaGlow title="Let the engine work for you" text="Join the waitlist and get early access to Algova's automated trading." />

      <Section title="What You Need" subtitle="Everything required to get started">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {NEEDS.map(([icon, title, text]) => <Card key={title} icon={icon} title={title}>{text}</Card>)}
        </div>
      </Section>

      <CtaTiles title="Have everything? Join now" />

      <Section title="Our Work Ethics" subtitle="At Algova, work ethics are our utmost priority.">
        <div className="grid gap-6 lg:grid-cols-3">
          <Card icon={Microscope} title="Our Research Philosophy">
            <dl className="space-y-3">
              <div><dt className="font-semibold text-zinc-700 dark:text-zinc-200">Fundamentals</dt><dd>Deep study of the company profile.</dd></div>
              <div><dt className="font-semibold text-zinc-700 dark:text-zinc-200">Technical Charts</dt><dd>Analysis to find the right time to buy and sell a particular stock.</dd></div>
              <div><dt className="font-semibold text-zinc-700 dark:text-zinc-200">Team</dt><dd>A team that values your profitability over everything else.</dd></div>
            </dl>
          </Card>
          <Card icon={Gauge} title="High Performance Research">
            <p className="mb-3">Obtaining research that is of exceptional quality and delivers outstanding results in terms of its performance and effectiveness.</p>
            <p>It emphasizes the importance of acquiring studies or investigations that yield superior outcomes and meet rigorous standards.</p>
          </Card>
          <Card icon={Eye} title="Utmost Transparency">
            <p className="mb-3">We believe that maintaining transparent numbers will foster trust and confidence in our organization.</p>
            <p>Given the volatile nature of the stock market, we are committed to keeping our customers informed about all market fluctuations.</p>
          </Card>
        </div>
      </Section>

      <CtaMarquee />

      <Section title="FAQ" subtitle="Questions about getting started">
        <div className="mx-auto max-w-3xl"><Faq items={FAQ} /></div>
      </Section>
    </>
  );
}

// Small app-style mock per step, pure Tailwind. Illustrative only: shows no amounts or returns.
function StepVisual({ step }: { step: number }) {
  const frame = "relative mx-auto w-full max-w-64 rounded-[2rem] border-4 border-zinc-900 bg-zinc-50 p-4 shadow-2xl dark:border-zinc-700 dark:bg-zinc-950";
  const row = "flex items-center gap-3 rounded-xl bg-white p-3 text-xs text-zinc-700 shadow-sm dark:bg-zinc-900 dark:text-zinc-300";
  return (
    <div aria-hidden className="relative">
      <div className="absolute inset-6 -z-10 rounded-full bg-brand/20 blur-3xl" />
      <div className={`${frame} animate-float`}>
        <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-zinc-300 dark:bg-zinc-700" />
        {step === 0 && (
          <div className="space-y-2">
            <p className="mb-3 text-sm font-semibold text-zinc-900 dark:text-white">Connect broker</p>
            {["Account created", "Broker selected", "Securely linked"].map((t, i) => (
              <div key={t} className={`${row} animate-[rise_.5s_ease-out_both]`} style={{ animationDelay: `${0.3 + i * 0.4}s` }}>
                <Check className="size-4 text-emerald-500" /> {t}
              </div>
            ))}
          </div>
        )}
        {step === 1 && (
          <div className="space-y-3">
            <p className="text-sm font-semibold text-zinc-900 dark:text-white">Your broker account</p>
            <div className={row}><Landmark className="size-4 text-brand" /> Funds stay with your broker</div>
            <div className="rounded-xl bg-white p-3 shadow-sm dark:bg-zinc-900">
              <p className="mb-2 text-xs text-zinc-500">Invested amount reflected</p>
              <div className="h-2 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                <div className="h-full origin-left animate-[grow_1.5s_ease-out_both] rounded-full bg-linear-to-r from-brand to-indigo-400" />
              </div>
            </div>
            <div className={row}><ShieldCheck className="size-4 text-emerald-500" /> Synced with Algova</div>
          </div>
        )}
        {step === 2 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-zinc-900 dark:text-white">Today</p>
              <span className="flex items-center gap-1.5 text-[10px] font-medium text-emerald-600">
                <span className="size-1.5 animate-ping rounded-full bg-emerald-500" /> Live
              </span>
            </div>
            <div className="flex h-20 items-end gap-1.5 rounded-xl bg-white p-3 shadow-sm dark:bg-zinc-900">
              {[40, 70, 55, 85, 60, 90].map((h, i) => (
                <span key={i} className="flex-1 origin-bottom animate-bar rounded-t bg-linear-to-t from-brand to-indigo-400" style={{ height: `${h}%`, animationDelay: `${i * 0.2}s` }} />
              ))}
            </div>
            <div className={row}><FileText className="size-4 text-brand" /> Daily report ready</div>
          </div>
        )}
      </div>
    </div>
  );
}
