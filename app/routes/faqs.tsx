import Faq, { faqLd } from "../components/Faq";
import PageHero from "../components/PageHero";
import { CtaGlow, CtaStrip, CtaTiles } from "../components/WaitlistCta";
import Section from "../components/Section";
import SmartLink from "../components/SmartLink";
import { langOf, seo } from "../site";
import { useT } from "../i18n";
import TEXT from "../content/faqs";

export const meta = ({ location }: { location: { pathname: string } }) => [...seo(location.pathname), faqLd(TEXT[langOf(location.pathname)].groups.flatMap((g) => g.items))];

// Anchor ids stay English so shared links like /faqs/#pricing-coins work in every language.
const IDS = ["about-algova", "pricing-coins", "algotrading-faqs", "trading-broker-faqs", "security-privacy"];

export default function Faqs() {
  const t = useT(TEXT);
  return (
    <>
      <PageHero title={t.hero.title} subtitle={t.hero.subtitle} />
      <CtaStrip text={t.strip.text} sub={t.strip.sub} />
      <Section title={t.title} subtitle={t.subtitle}>
        <nav aria-label={t.topics} className="mb-12 flex flex-wrap justify-center gap-3">
          {t.groups.map((g, i) => (
            <a key={g.group} href={`#${IDS[i]}`} className="rounded-full border border-zinc-200 px-3.5 py-1.5 text-sm text-zinc-600 transition hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-300 dark:hover:text-white">
              {g.group}
            </a>
          ))}
        </nav>
        <div className="grid gap-12 lg:grid-cols-2">
          {t.groups.map((g, i) => (
            <div key={g.group} id={IDS[i]} className="scroll-mt-28">
              <Faq title={g.group} items={g.items} />
              {IDS[i] === "pricing-coins" && (
                <SmartLink to="/pricing/" className="mt-4 inline-block text-sm font-medium text-zinc-900 hover:underline dark:text-white">{t.pricing}</SmartLink>
              )}
            </div>
          ))}
        </div>
        <p className="mt-12 text-center text-zinc-500 dark:text-zinc-400">
          {t.more[0]}
          <SmartLink to="/contact/" className="text-brand hover:underline">{t.more[1]}</SmartLink>
          {t.more[2]}
        </p>
      </Section>

      <CtaGlow title={t.glow} />
      <CtaTiles />
    </>
  );
}
