import { ArrowLeftRight, Info } from "lucide-react";
import { useState } from "react";
import { EDUCATION_PER_100, INVEST, MSME_PER_100, NONPROFIT_FEE, PROFIT, SLABS, Slider, n } from "./PlanCards";
import { useT } from "../i18n";
import TEXT from "../content/calculator";

// Mirrors algova_webapp_api coins.py: fee() per plan, and welcome + broker coupons per account type (organisations get NEWBUSINESS).
// Per plan, in content/calculator.ts order: how it's charged (coins per ₹100 of profit, by investment slab, or flat) and free coins.
const PLANS: { per100?: number; slabs?: true; flat?: number; free: number }[] = [
  { per100: 1, free: 200 + 50 }, { slabs: true, free: 50 + 50 }, { per100: MSME_PER_100, free: 50 + 50 },
  { per100: EDUCATION_PER_100, free: 50 + 50 }, { flat: NONPROFIT_FEE, free: 50 + 50 },
];

export default function FeeCalculator() {
  const t = useT(TEXT);
  const [plan, setPlan] = useState(0);
  const [pi, setPi] = useState(3);
  const [ii, setIi] = useState(1);
  const p = PLANS[plan];
  const fee = p.per100 !== undefined ? Math.floor(PROFIT[pi] / 100) * p.per100 : p.flat ?? SLABS.find(([cap]) => INVEST[ii] <= cap)![1];
  const free = p.free;
  const rows = [[t.perTrade, fee, ""], [t.welcome, free, fee ? t.trades_(n(Math.floor(free / fee))) : ""]] as const;

  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-zinc-200 bg-white p-6 md:p-8 dark:border-zinc-800 dark:bg-zinc-900/40">
      <div role="radiogroup" className="grid grid-cols-3 gap-1 rounded-xl sm:grid-cols-5 bg-zinc-100 p-1 dark:bg-zinc-800">
        {t.plans.map((p, i) => (
          <button key={p} type="button" role="radio" aria-checked={plan === i} onClick={() => setPlan(i)}
            className={`rounded-lg px-2 py-2 text-sm font-medium transition ${plan === i ? "bg-white text-brand shadow dark:bg-zinc-900 dark:text-indigo-300" : "text-zinc-600 dark:text-zinc-300"}`}>
            {p}
          </button>
        ))}
      </div>

      {p.flat === undefined && (
        <div className="mt-6">
          {p.per100 !== undefined && <Slider label={t.profit} stops={PROFIT} value={pi} onChange={setPi} />}
          {p.slabs && <Slider label={t.invest} stops={INVEST} value={ii} onChange={setIi} />}
        </div>
      )}

      {/* One grid for both rows: the coins and ₹ columns line up and never wrap, whatever the numbers. */}
      <div aria-live="polite" className="mt-6 grid grid-cols-[1fr_auto_auto_auto] items-center gap-x-3 rounded-2xl bg-gradient-to-br from-brand to-violet-600 px-6 text-white shadow-lg shadow-brand/20">
        {rows.map(([label, coins, sub], i) => (
          <div key={label} className={`col-span-4 grid grid-cols-subgrid items-center py-4 ${i ? "border-t border-white/20" : ""}`}>
            <span className="min-w-0 text-sm opacity-90">{label}{sub && <span className="block text-xs opacity-75">{sub}</span>}</span>
            <span className="text-right text-lg font-bold whitespace-nowrap tabular-nums md:text-2xl">{t.coins(n(coins))}</span>
            <ArrowLeftRight className="size-4 opacity-60" />
            <span className="text-lg font-bold whitespace-nowrap tabular-nums md:text-2xl">₹{n(coins)}</span>
          </div>
        ))}
      </div>

      <p className="mt-4 flex items-start gap-2 text-xs text-zinc-500 dark:text-zinc-400">
        <Info className="mt-0.5 size-3.5 shrink-0" />{t.welcomeNote(free)} {t.note}
      </p>
    </div>
  );
}
