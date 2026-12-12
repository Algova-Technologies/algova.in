import {
  ArrowLeftRight, Ban, CalendarCheck, Coins, FileText, Gift, HandHeart, Headset, MessageCircle, Scale, Send, ShieldCheck, Users, Wallet, type LucideIcon,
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

/** One plan, as six stacked sections: header, call to action, price, rate box, features, grey hints. In a grid of cards the
 * sections sit on shared subgrid rows, so every header, button, price, box and list starts at the same height. */
// `care`: the non-profit card's quiet tone: a soft green wash and border, green icons, a hand-and-heart mark top right.
function Card({ plan, icons, featured, care, tag, box, className = "" }: { plan: Plan; icons: LucideIcon[]; featured?: boolean; care?: boolean; tag?: string; box?: React.ReactNode; className?: string }) {
  const t = useT(TEXT);
  return (
    <div className={`row-span-6 grid grid-rows-subgrid gap-y-0 rounded-3xl border p-6 ${className} ${featured
      ? "border-brand/40 bg-brand/[0.04] ring-4 ring-brand/5 dark:border-indigo-500/40 dark:bg-indigo-500/10"
      : care ? "border-emerald-300/60 bg-emerald-50/50 dark:border-emerald-500/25 dark:bg-emerald-500/[0.06]"
      : "border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/40"}`}>
      <div>
        <p className="flex min-h-6 items-center justify-between gap-2 text-sm font-semibold text-zinc-900 dark:text-white">
          {plan.name}
          {tag && <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${featured
            ? "bg-brand text-white dark:bg-indigo-500" : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"}`}>{tag}</span>}
          {care && <span aria-hidden className="grid size-6 place-items-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400"><HandHeart className="size-3.5" /></span>}
        </p>
        <h3 className="mt-3 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-white">{plan.title}</h3>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{plan.sub}</p>
      </div>
      <SmartLink to={GET_STARTED_URL} className={`mt-5 self-start w-full rounded-full px-5 py-2.5 text-center text-sm font-medium transition ${featured
        ? "bg-brand text-white shadow-sm hover:bg-brand-light"
        : care ? "border border-emerald-300 text-emerald-800 hover:bg-emerald-50 dark:border-emerald-500/40 dark:text-emerald-300 dark:hover:bg-emerald-500/10"
        : "border border-zinc-300 text-zinc-900 hover:border-brand/50 hover:text-brand dark:border-zinc-700 dark:text-white dark:hover:text-indigo-300"}`}>
        {t.cta}
      </SmartLink>
      <p className="mt-6 flex flex-wrap items-baseline gap-x-1.5">
        <span className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">{plan.price}</span>
        <span className="text-sm text-zinc-500 dark:text-zinc-400">{plan.per}</span>
      </p>
      <div className="mt-4">{box}</div>
      <ul className="mt-6 space-y-3">
        {plan.features.map((f, i) => {
          const Icon = icons[i];
          return (
            <li key={f} className="flex items-start gap-3 text-sm text-zinc-700 dark:text-zinc-300">
              <Icon className={`mt-0.5 size-4 shrink-0 ${care ? "text-emerald-600 dark:text-emerald-400" : "text-brand dark:text-indigo-400"}`} />{f}
            </li>
          );
        })}
      </ul>
      <div className="space-y-1 self-end pt-8 text-xs text-zinc-400 dark:text-zinc-500">
        {plan.hints.map((h) => <p key={h}>{h}</p>)}
      </div>
    </div>
  );
}

/** The rates inside a card: one row per slab or per organisation type. Fills its row, so boxes are the same height side by side. */
type Row = [label: string, sub: string, price: string, per: string];
function RateBox({ rows }: { rows: Row[] }) {
  return (
    <div className="flex h-full flex-col divide-y divide-zinc-200 rounded-2xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
      {rows.map(([label, sub, price, per]) => (
        <div key={label} className="flex flex-1 items-center justify-between gap-3 px-4 py-2.5">
          <span className="min-w-0">
            <span className="block text-sm font-semibold whitespace-nowrap text-zinc-900 dark:text-white">{label}</span>
            <span className="block text-xs text-zinc-500 dark:text-zinc-400">{sub}</span>
          </span>
          <span className="flex shrink-0 flex-col items-end whitespace-nowrap">
            <b className="text-sm text-zinc-900 dark:text-white">{price}</b>
            {per && <span className="text-xs text-zinc-500 dark:text-zinc-400">{per}</span>}
          </span>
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
        <div className="mx-auto grid max-w-md">
          <Card plan={i} icons={ICONS.individual} featured />
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card plan={b} icons={ICONS.business} featured tag={b.tag}
            box={<RateBox rows={b.tiers.map(([label, sub], k) => [label, sub, t.coins(SLABS[k][1]), t.perTrade])} />} />
          <Card plan={m} icons={ICONS.msme} tag={m.tag}
            box={<RateBox rows={[...m.rows.map(([label, sub], k): Row => [label, sub, t.coins(k ? EDUCATION_PER_100 : MSME_PER_100), t.per100]), [m.small[0], m.small[1], m.small[2], ""]]} />} />
          {/* Tablet (two columns): the third card is centred on its own row instead of hugging the left. */}
          <Card plan={np} icons={ICONS.nonprofit} care className="md:col-span-2 md:mx-auto md:w-[calc(50%-0.75rem)] lg:col-span-1 lg:w-auto"
            box={<RateBox rows={b.tiers.map(([label, sub]) => [label, sub, t.coins(NONPROFIT_FEE), t.perTrade])} />} />
        </div>
      )}

      <p className="mt-6 flex items-center justify-center gap-1.5 text-sm text-zinc-500 dark:text-zinc-400">
        <Coins className="size-4" />{t.coin}
      </p>
    </>
  );
}
