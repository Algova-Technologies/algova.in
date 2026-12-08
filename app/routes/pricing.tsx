import { BriefcaseBusiness, Coins, CreditCard, Gift, Info, Receipt, Send, ShieldCheck, Ticket, User, Users } from "lucide-react";
import Card from "../components/Card";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import { CtaStrip, CtaTiles } from "../components/WaitlistCta";
import { seo } from "../site";
import { useT } from "../i18n";
import TEXT from "../content/pricing";

export const meta = ({ location }: { location: { pathname: string } }) => seo(location.pathname);

const COIN_ICONS = [Coins, Receipt, Gift, Users, Ticket, Send, CreditCard];
const ADVANTAGE_ICONS = [ShieldCheck, Users];

// The slabs come first and stand out; how coins work follows as cards.
export default function Pricing() {
  const t = useT(TEXT);
  const b = t.business;
  return (
    <>
      <PageHero title={t.hero.title} subtitle={t.hero.subtitle} />

      <Section id="plans" title={t.plans.title} subtitle={t.plans.subtitle}>
        <div className="grid gap-6 md:grid-cols-2">
          <Card title={t.individual.title} icon={User}>
            <p className="my-4 rounded-xl bg-brand/10 px-4 py-4 text-center text-lg font-semibold text-brand dark:bg-indigo-500/15 dark:text-indigo-300">
              {t.individual.rate}
            </p>
            <p>{t.individual.example}</p>
            <p className="mt-1 text-xs">{t.individual.note}</p>
          </Card>

          <Card title={b.title} icon={BriefcaseBusiness} className="border-brand/40 ring-4 ring-brand/5 dark:border-indigo-500/40">
            <p className="mt-1 mb-3 font-medium text-zinc-700 dark:text-zinc-200">{b.intro}</p>
            <table className="w-full overflow-hidden rounded-xl text-left ring-1 ring-brand/25 dark:ring-indigo-500/30">
              <tbody>
                {[...b.tiers, b.ngo].map(([range, coins], i) => (
                  <tr key={range} className={i === b.tiers.length ? "border-t border-brand/20" : i % 2 ? "" : "bg-brand/[0.06] dark:bg-indigo-500/10"}>
                    <th scope="row" className="px-4 py-2.5 font-normal">{range}</th>
                    <td className="px-4 py-2.5 text-right text-base font-semibold text-brand dark:text-indigo-300">{coins}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-2 text-xs">{b.note}</p>
            <h4 className="mt-5 mb-2 font-semibold text-zinc-900 dark:text-white">{b.advantagesTitle}</h4>
            <ul className="space-y-2">
              {b.advantages.map(([title, text], i) => {
                const Icon = ADVANTAGE_ICONS[i];
                return (
                  <li key={title} className="flex gap-3 rounded-xl bg-emerald-500/10 px-3 py-2.5">
                    <Icon className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span><b className="block text-zinc-900 dark:text-zinc-100">{title}</b>{text}</span>
                  </li>
                );
              })}
            </ul>
          </Card>
        </div>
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
