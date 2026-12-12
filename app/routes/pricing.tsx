import { Coins, CreditCard, Gift, Info, Receipt, Send, Ticket, Users } from "lucide-react";
import Card from "../components/Card";
import FeeCalculator from "../components/FeeCalculator";
import PlanCards from "../components/PlanCards";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import { CtaStrip, CtaTiles } from "../components/WaitlistCta";
import { seo } from "../site";
import { useT } from "../i18n";
import TEXT from "../content/pricing";
import CALC from "../content/calculator";

export const meta = ({ location }: { location: { pathname: string } }) => seo(location.pathname);

const COIN_ICONS = [Coins, Receipt, Gift, Users, Ticket, Send, CreditCard];

// The slabs come first and stand out; how coins work follows as cards.
export default function Pricing() {
  const t = useT(TEXT);
  const c = useT(CALC);
  return (
    <>
      <PageHero title={t.hero.title} subtitle={t.hero.subtitle} />

      <Section id="plans" title={t.plans.title} subtitle={t.plans.subtitle}>
        <PlanCards />
      </Section>

      <Section id="calculator" title={c.title} subtitle={c.subtitle} className="pt-0 md:pt-0">
        <FeeCalculator />
      </Section>

      <Section id="coins" title={t.coins.title} subtitle={t.coins.subtitle}>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {t.coins.items.map(([title, text], i) => (
            <Card key={title} title={title} icon={COIN_ICONS[i]} className={i === 3 ? "md:col-span-2 lg:col-span-3" : ""}>
              {text}
              {i === 3 && (
                <span className="mt-3 flex flex-wrap gap-2">
                  {t.coins.referral.map(([step, coins]) => (
                    <span key={step} className="rounded-full border border-zinc-200 px-3 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-700 dark:text-zinc-200">
                      {step} <b className="text-emerald-600 dark:text-emerald-400">+{coins}</b>
                    </span>
                  ))}
                </span>
              )}
            </Card>
          ))}
        </div>
        <p className="mt-8 flex items-center justify-center gap-2 text-center text-sm text-zinc-500 dark:text-zinc-400">
          <Info className="size-4 shrink-0" />{t.coins.unlock}
        </p>
      </Section>

      <CtaStrip text={t.strip.text} sub={t.strip.sub} />
      <CtaTiles />
    </>
  );
}
