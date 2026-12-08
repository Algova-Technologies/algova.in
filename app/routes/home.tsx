import { Atom, BadgeCheck, BriefcaseBusiness, ChartColumn, Check, Crosshair, FileText, Gem, GraduationCap, HeartHandshake, ShieldCheck, ShieldHalf, Headset, LifeBuoy, Plug, Rocket, Send, Sparkles, Sprout, Wallet, WandSparkles, Workflow, ChartNoAxesCombined, type LucideIcon } from "lucide-react";
import Button from "../components/Button";
import Faq, { faqLd } from "../components/Faq";
import Steps from "../components/Steps";
import SmartLink from "../components/SmartLink";
import Card from "../components/Card";
import FeatureBox from "../components/FeatureBox";
import { CtaGlow, CtaMarquee, CtaSpotlight, CtaStrip, CtaTiles } from "../components/WaitlistCta";
import Section from "../components/Section";
import { GET_STARTED_URL, langOf, seo } from "../site";
import { usePillars } from "../pillars";
import { useT } from "../i18n";
import TEXT from "../content/home";

export const meta = ({ location }: { location: { pathname: string } }) => [...seo(location.pathname), faqLd(TEXT[langOf(location.pathname)].faq.items)];

// Icons pair with the text arrays in content/home.ts by position.
const WHY_ICONS = [Atom, Workflow, Gem, Headset, Send, LifeBuoy];
const GLANCE_ICONS: LucideIcon[] = [GraduationCap, Wallet, Workflow, FileText];
const TRUST_ICONS = [HeartHandshake, BadgeCheck, Sparkles];
const ALGO_ICONS = [Rocket, Crosshair, ShieldHalf];
const SERVICE_ICONS = [ChartColumn, WandSparkles, ChartNoAxesCombined];

const BARS = [40, 65, 50, 80, 60, 90, 72];

// Hero visual: an app-style preview built from Tailwind (no image request). Illustrative, shows no returns.
function HeroPreview() {
  const t = useT(TEXT).preview;
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div aria-hidden className="absolute -inset-6 -z-10 rounded-[2rem] bg-linear-to-br from-brand/25 via-indigo-400/10 to-emerald-400/20 blur-2xl" />
      <div className="rounded-3xl border border-zinc-200 bg-white/90 p-6 shadow-2xl shadow-brand/10 backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/90">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-zinc-900 dark:text-white">{t.title}</span>
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
            <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-75" /><span className="relative size-2 rounded-full bg-emerald-500" /></span>
            {t.live}
          </span>
        </div>
        <div className="mt-5 flex items-center gap-3 rounded-2xl bg-zinc-50 p-3 dark:bg-zinc-800/60">
          <span className="grid size-9 place-items-center rounded-xl bg-brand/10 text-brand dark:bg-indigo-500/15 dark:text-indigo-400"><Plug className="size-4" /></span>
          <span className="flex-1 text-sm text-zinc-700 dark:text-zinc-200">{t.connected}</span>
          <Check className="size-4 text-emerald-500" />
        </div>
        <p className="mt-5 mb-3 text-xs text-zinc-500">{t.week}</p>
        <div aria-hidden className="flex h-28 items-end gap-2">
          {BARS.map((h, i) => (
            <span key={i} className="flex-1 origin-bottom animate-bar rounded-t-md bg-linear-to-t from-brand to-indigo-400" style={{ height: `${h}%`, animationDelay: `${i * 0.2}s` }} />
          ))}
        </div>
        <div className="mt-5 grid grid-cols-3 gap-2 text-center text-xs font-medium">
          {t.steps.map((s) => (
            <span key={s} className="rounded-xl border border-zinc-200 py-2 text-zinc-700 dark:border-zinc-700 dark:text-zinc-200">{s}</span>
          ))}
        </div>
      </div>
      <div className="absolute -bottom-5 -left-4 flex animate-float items-center gap-2 rounded-2xl border border-zinc-200 bg-white px-3 py-2 text-xs shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
        <FileText className="size-4 text-brand dark:text-indigo-400" /> <span className="text-zinc-700 dark:text-zinc-200">{t.report}</span>
      </div>
      <div className="absolute -top-4 -right-3 flex animate-float items-center gap-2 rounded-2xl border border-zinc-200 bg-white px-3 py-2 text-xs shadow-lg [animation-delay:-3s] dark:border-zinc-800 dark:bg-zinc-900">
        <ShieldCheck className="size-4 text-emerald-500" /> <span className="text-zinc-700 dark:text-zinc-200">{t.funds}</span>
      </div>
    </div>
  );
}

export default function Home() {
  const t = useT(TEXT);
  const pillars = usePillars();
  return (
    <>
      <section className="hero-bg overflow-x-clip px-5 pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl md:text-7xl dark:text-white">
              {t.hero.title} <span className="text-brand dark:text-indigo-400">{t.hero.accent}</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-base leading-7 sm:text-lg sm:leading-8 text-pretty text-zinc-500 lg:mx-0 dark:text-zinc-400">
              {t.hero.text}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <Button to={GET_STARTED_URL}>{t.hero.cta}</Button>
              <SmartLink to="/how-it-works/" className="rounded-full px-5 py-3 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900">
                {t.hero.how}
              </SmartLink>
            </div>
            <p className="mt-8 text-xs text-zinc-500">
              <ShieldCheck className="mr-1.5 inline size-4 align-[-4px] text-emerald-500" />{t.hero.safe}
            </p>
          </div>
          <HeroPreview />
        </div>
      </section>

      <Section id="about" title={t.about.title} subtitle={t.about.subtitle}>
        <div className="grid items-center gap-8 md:grid-cols-[7fr_5fr]">
          <div className="space-y-4 text-base leading-7 sm:text-lg sm:leading-8 text-zinc-500 dark:text-zinc-400">
            {t.about.paras.map((p) => <p key={p}>{p}</p>)}
            <p>
              {t.about.magic}{" "}
              <a href="#algo-trading" className="text-brand hover:underline">{t.about.readMore}</a>
            </p>
          </div>
          <ul className="grid gap-3 rounded-3xl bg-linear-to-br from-brand to-indigo-400 p-6 text-white shadow-xl shadow-brand/20">
            {t.about.glance.map((g, i) => [GLANCE_ICONS[i], g] as const).map(([Icon, t]) => (
              <li key={t} className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 text-sm font-medium backdrop-blur transition hover:bg-white/20">
                <Icon className="size-5 shrink-0" /> {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {t.about.cards.map(([title, text]) => <Card key={title} title={title}>{text}</Card>)}
        </div>
      </Section>

      <CtaGlow />

      <Section id="how-it-works" title={t.how.title} subtitle={t.how.subtitle}>
        <Steps steps={t.how.steps.map(([title, text]) => ({ title, text }))} />
        <p className="mt-8 text-center">
          <SmartLink to="/how-it-works/" className="text-sm font-medium text-zinc-900 hover:underline dark:text-white">{t.how.more}</SmartLink>
        </p>
      </Section>

      <CtaStrip />

      <Section id="why-trust" title={t.trust.title} subtitle={t.trust.subtitle}>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.trust.why.map((title, i) => <FeatureBox key={title} icon={WHY_ICONS[i]} title={title} />)}
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {t.trust.cards.map(([title, text], i) => <Card key={title} icon={TRUST_ICONS[i]} title={title}>{text}</Card>)}
        </div>
      </Section>

      <CtaTiles />

      <Section id="algo-trading" title={t.algo.title} subtitle={t.algo.subtitle}>
        <div className="mx-auto mb-10 max-w-4xl space-y-4 text-left text-base leading-7 text-zinc-500 sm:text-center sm:text-lg sm:leading-8 dark:text-zinc-400">
          {t.algo.paras.map((p) => <p key={p}>{p}</p>)}
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {t.algo.cards.map(([title, text], i) => <Card key={title} title={title} icon={ALGO_ICONS[i]}>{text}</Card>)}
        </div>
      </Section>

      <Section id="advantages" title={t.adv.title} subtitle={t.adv.subtitle}>
        <p className="mx-auto mb-10 max-w-4xl text-left text-zinc-500 sm:text-center dark:text-zinc-400">
          {t.adv.text}
        </p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.adv.items.map((a) => <FeatureBox key={a} icon={Check} title={a} />)}
        </div>
      </Section>

      <CtaMarquee />

      <Section id="pillars" title={t.pillars.title} subtitle={t.pillars.subtitle}>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {pillars.map(({ icon, title, text }) => <Card key={title} icon={icon} title={title}>{text}</Card>)}
        </div>
      </Section>

      <Section id="services" title={t.services.title} subtitle={t.services.subtitle}>
        <div className="grid gap-6 md:grid-cols-3">
          {t.services.items.map(([title, text], i) => (
            <Card key={title} title={title} icon={SERVICE_ICONS[i]}>{text}</Card>
          ))}
        </div>
      </Section>

      <CtaSpotlight />

      <Section id="pricing" title={t.pricing.title} subtitle={t.pricing.subtitle}>
        <div className="grid gap-6 md:grid-cols-2">
          <Card title={t.pricing.user.title} icon={Sprout}>
            <PriceList
              color="text-brand dark:text-indigo-400"
              items={[
                <>{t.pricing.user.free} <span className="text-zinc-400">{t.pricing.user.upTo}</span></>,
                null,
                ...t.pricing.user.items,
              ]}
              rates={t.pricing.user.rates}
            />
          </Card>
          <Card title={t.pricing.business.title} icon={BriefcaseBusiness} className="border-brand/40 ring-4 ring-brand/5 dark:border-indigo-500/40">
            <PriceList
              color="text-brand dark:text-indigo-400"
              items={[t.pricing.business.min, null, ...t.pricing.business.items]}
              rates={t.pricing.business.rates}
            />
          </Card>
        </div>
        <p className="mt-8 text-center">
          <SmartLink to="/pricing/" className="text-sm font-medium text-zinc-900 hover:underline dark:text-white">{t.pricing.all}</SmartLink>
        </p>
      </Section>

      <CtaStrip text={t.pricing.strip.text} sub={t.pricing.strip.sub} />

      <Section id="faq" title={t.faq.title} subtitle={t.faq.subtitle}>
        <div className="mx-auto max-w-3xl">
          <Faq items={t.faq.items} />
          <p className="mt-8 text-center">
            <SmartLink to="/faqs/" className="text-sm font-medium text-zinc-900 hover:underline dark:text-white">{t.faq.all}</SmartLink>
          </p>
        </div>
      </Section>
    </>
  );
}

// `null` in items marks where the coin rates go.
function PriceList({ items, rates, color }: { items: (React.ReactNode | null)[]; rates: string[]; color: string }) {
  return (
    <ul className="mt-4 space-y-2.5 text-sm">
      {items.map((it, i) =>
        it === null ? (
          <li key={i} className="rounded-xl bg-zinc-50 px-3 py-2.5 font-medium text-zinc-700 dark:bg-zinc-800/60 dark:text-zinc-200">
            {rates.map((r) => <p key={r}>{r}</p>)}
          </li>
        ) : (
          <li key={i} className="flex items-center gap-2">
            <Check className={`size-4 shrink-0 ${color}`} /> <span>{it}</span>
          </li>
        ),
      )}
    </ul>
  );
}
