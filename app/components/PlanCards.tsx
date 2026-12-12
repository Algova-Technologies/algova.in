import {
  ArrowLeftRight, Ban, CalendarCheck, Coins, FileText, Gift, Headset, MessageCircle, Scale, Send, ShieldCheck, Users, Wallet, type LucideIcon,
} from "lucide-react";
import { useState } from "react";
import SmartLink from "./SmartLink";
import { GET_STARTED_URL } from "../site";
import { useT } from "../i18n";
import TEXT from "../content/plans";

// Fee rules mirror algova_webapp_api coins.py fee(): personal pays per full ₹100 of net profit; business by investment slab;
// non-profit flat; MSME and education per ₹100 at the app's admin-set rates (fee_msme / fee_education), which default to 1.
export const SLABS = [[25_000, 10], [50_000, 20], [Infinity, 50]] as const;
export const NONPROFIT_FEE = 4;
export const MSME_PER_100 = 1, EDUCATION_PER_100 = 1;
export const n = (x: number) => x.toLocaleString("en-IN");

// Icons: same order as each plan's features in content/plans.ts.
const ICONS: Record<"individual" | "business" | "msme" | "nonprofit", LucideIcon[]> = {
  individual: [ShieldCheck, Gift, CalendarCheck, Users, Send, FileText, MessageCircle],
  business: [ShieldCheck, Wallet, ArrowLeftRight, Gift, Users, Headset],
  msme: [ShieldCheck, Ban, Wallet, Gift, Users, Headset],
  nonprofit: [ShieldCheck, Scale, Wallet, Gift, Users, Headset],
};

type Plan = { name: string; title: string; sub: string; price: string; per: string; features: string[]; hints: string[] };

/** One plan: name, headline, call to action, price, an optional rate box, features with icons, grey hints at the bottom. */
function Card({ plan, icons, featured, banner, box }: { plan: Plan; icons: LucideIcon[]; featured?: boolean; banner?: string; box?: React.ReactNode }) {
  const t = useT(TEXT);
  return (
    <div className={`flex h-full flex-col overflow-hidden rounded-3xl border ${featured
      ? "border-brand/40 bg-brand/[0.04] ring-4 ring-brand/5 dark:border-indigo-500/40 dark:bg-indigo-500/10"
      : "border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/40"}`}>
      {banner && <p className="bg-brand px-4 py-2 text-center text-xs font-medium text-white dark:bg-indigo-500">{banner}</p>}
      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm font-semibold text-zinc-900 dark:text-white">{plan.name}</p>
        <h3 className="mt-3 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-white">{plan.title}</h3>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{plan.sub}</p>
        <SmartLink to={GET_STARTED_URL} className={`mt-5 rounded-full px-5 py-2.5 text-center text-sm font-medium transition ${featured
          ? "bg-brand text-white shadow-sm hover:bg-brand-light"
          : "border border-zinc-300 text-zinc-900 hover:border-brand/50 hover:text-brand dark:border-zinc-700 dark:text-white dark:hover:text-indigo-300"}`}>
          {t.cta}
        </SmartLink>
        <p className="mt-6 flex flex-wrap items-baseline gap-x-1.5">
          <span className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">{plan.price}</span>
          <span className="text-sm text-zinc-500 dark:text-zinc-400">{plan.per}</span>
        </p>
        {box}
        <ul className="mt-6 space-y-3">
          {plan.features.map((f, i) => {
            const Icon = icons[i];
            return (
              <li key={f} className="flex items-start gap-3 text-sm text-zinc-700 dark:text-zinc-300">
                <Icon className="mt-0.5 size-4 shrink-0 text-brand dark:text-indigo-400" />{f}
              </li>
            );
          })}
        </ul>
        <div className="mt-auto space-y-1 pt-8 text-xs text-zinc-400 dark:text-zinc-500">
          {plan.hints.map((h) => <p key={h}>{h}</p>)}
        </div>
      </div>
    </div>
  );
}

/** The rates inside a card: one row per slab or per organisation type. */
function RateBox({ rows }: { rows: [label: string, sub: string, price: string, per: string][] }) {
  return (
    <div className="mt-4 divide-y divide-zinc-200 rounded-2xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
      {rows.map(([label, sub, price, per]) => (
        <div key={label} className="flex items-center justify-between gap-3 px-4 py-2.5">
          <span className="min-w-0">
            <span className="block text-sm font-semibold text-zinc-900 dark:text-white">{label}</span>
            <span className="block text-xs text-zinc-500 dark:text-zinc-400">{sub}</span>
          </span>
          <span className="shrink-0 text-sm whitespace-nowrap text-zinc-500 dark:text-zinc-400"><b className="text-zinc-900 dark:text-white">{price}</b> {per}</span>
        </div>
      ))}
    </div>
  );
}

export default function PlanCards() {
  const t = useT(TEXT);
  const [tab, setTab] = useState(0);
  const { individual: i, business: b, msme: m, nonprofit: np } = t;

  return (
    <>
      <div role="tablist" className="mx-auto mb-8 flex w-fit rounded-full bg-zinc-100 p-1 dark:bg-zinc-800">
        {t.tabs.map((label, k) => (
          <button key={label} type="button" role="tab" aria-selected={tab === k} onClick={() => setTab(k)}
            className={`rounded-full px-5 py-2 text-sm font-medium transition ${tab === k ? "bg-white text-zinc-900 shadow dark:bg-zinc-950 dark:text-white" : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"}`}>
            {label}
          </button>
        ))}
      </div>

      {tab === 0 ? (
        <div className="mx-auto max-w-md">
          <Card plan={i} icons={ICONS.individual} featured />
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card plan={b} icons={ICONS.business} featured
            box={<RateBox rows={b.tiers.map(([label, sub], k) => [label, sub, t.coins(SLABS[k][1]), t.perTrade])} />} />
          <Card plan={m} icons={ICONS.msme} banner={m.banner}
            box={<RateBox rows={m.rows.map(([label, sub], k) => [label, sub, t.coins(k ? EDUCATION_PER_100 : MSME_PER_100), t.per100])} />} />
          <Card plan={np} icons={ICONS.nonprofit} />
        </div>
      )}

      <p className="mt-6 flex items-center justify-center gap-1.5 text-sm text-zinc-500 dark:text-zinc-400">
        <Coins className="size-4" />{t.coin}
      </p>
    </>
  );
}
