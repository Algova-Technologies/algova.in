import { BadgeCheck, CircleX, Cpu, Eye, Rocket, Scale, Users } from "lucide-react";
import Faq, { faqLd } from "../components/Faq";
import Card from "../components/Card";
import CheckList from "../components/CheckList";
import IconBox from "../components/IconBox";
import PageHero from "../components/PageHero";
import { CtaGlow, CtaSpotlight, CtaStrip, CtaTiles } from "../components/WaitlistCta";
import Section from "../components/Section";
import { langOf, seo } from "../site";
import { usePillars } from "../pillars";
import { useT } from "../i18n";
import TEXT from "../content/about";

export const meta = ({ location }: { location: { pathname: string } }) => [...seo(location.pathname), faqLd(TEXT[langOf(location.pathname)].faq.items)];

const BELIEVE_ICONS = [Cpu, Scale, Eye];

export default function About() {
  const t = useT(TEXT);
  const pillars = usePillars();
  return (
    <>
      <PageHero title={t.hero.title} subtitle={t.hero.subtitle} />

      <Section title={t.who.title} subtitle={t.who.subtitle}>
        <div className="mx-auto max-w-4xl space-y-4 text-left text-base leading-7 text-zinc-500 sm:text-center sm:text-lg sm:leading-8 dark:text-zinc-400">
          <p>
            {t.who.p1[0]}<b className="text-zinc-700 dark:text-zinc-200">Algova Investments Ltd.</b>{t.who.p1[1]}
          </p>
          <p>{t.who.p2}</p>
          <p>{t.who.p3}</p>
        </div>
      </Section>

      <CtaStrip text={t.strip.text} sub={t.strip.sub} />

      <Section title={t.believe.title} subtitle={t.believe.subtitle}>
        <div className="grid gap-6 md:grid-cols-3">
          {t.believe.cards.map(([title, text], i) => <Card key={title} title={title} icon={BELIEVE_ICONS[i]}>{text}</Card>)}
        </div>
      </Section>

      <Section title={t.pillars.title} subtitle={t.pillars.subtitle}>
        <div className="grid gap-8 md:grid-cols-2">
          {pillars.map((p) => <IconBox key={p.title} icon={p.icon} title={p.title}>{p.text}</IconBox>)}
        </div>
      </Section>

      <CtaTiles title={t.tiles} />

      <Section title={t.work.title} subtitle={t.work.subtitle}>
        <div className="grid items-start gap-10 md:grid-cols-2">
          <CheckList items={t.work.steps} />
          <div className="space-y-8">
            <IconBox icon={Users} title={t.work.everyone.title}>{t.work.everyone.text}</IconBox>
            <IconBox icon={Rocket} title={t.work.headed.title}>
              {t.work.headed.text}{" "}
              <a href="#mission" className="text-brand hover:underline">{t.work.headed.link}</a>{t.work.headed.end}
            </IconBox>
          </div>
        </div>
      </Section>

      <Section title={t.clear.title} subtitle={t.clear.subtitle}>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-zinc-200 p-8 dark:border-zinc-800">
            <h3 className="mb-5 text-lg font-semibold text-zinc-900 dark:text-white">{t.clear.is}</h3>
            <ul className="space-y-3">
              {t.clear.isItems.map((x) => (
                <li key={x} className="flex gap-2"><BadgeCheck className="mt-1 size-5 shrink-0 text-emerald-500" />{x}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-zinc-200 p-8 dark:border-zinc-800">
            <h3 className="mb-5 text-lg font-semibold text-zinc-900 dark:text-white">{t.clear.isNot}</h3>
            <ul className="space-y-3">
              {t.clear.isNotItems.map((x) => (
                <li key={x} className="flex gap-2"><CircleX className="mt-1 size-5 shrink-0 text-red-500" />{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <CtaGlow title={t.glow.title} text={t.glow.text} />

      <Section id="mission" title={t.mv.title} subtitle={t.mv.subtitle}>
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h3 className="mb-6 text-lg font-semibold text-zinc-900 dark:text-white">{t.mv.mission}</h3>
            <CheckList items={t.mv.missionItems} />
          </div>
          <div>
            <h3 className="mb-6 text-lg font-semibold text-zinc-900 dark:text-white">{t.mv.vision}</h3>
            <CheckList items={t.mv.visionItems} />
          </div>
        </div>
      </Section>

      <CtaSpotlight />

      <Section title={t.faq.title} subtitle={t.faq.subtitle}>
        <div className="mx-auto max-w-3xl"><Faq items={t.faq.items} /></div>
      </Section>
    </>
  );
}
