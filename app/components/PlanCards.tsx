import {
  BriefcaseBusiness, CalendarCheck, Coins, FileText, Gift, HandHeart, Headset, Lock, MessageCircle, Send, ShieldCheck, User, Users, type LucideIcon,
} from "lucide-react";
import { useState } from "react";
import IconTile from "./IconTile";
import { useT } from "../i18n";
import TEXT from "../content/plans";

// Same order as features in content/plans.ts.
const INDIVIDUAL_ICONS = [ShieldCheck, Gift, CalendarCheck, Users, Send, FileText, MessageCircle];
const BUSINESS_ICONS = [ShieldCheck, Lock, HandHeart, Gift, Users, FileText, Headset];
// Fee rules mirror algova_webapp_api coins.py fee(): personal pays per full ₹100 of net profit; business by investment slab.
const SLABS = [[25_000, 10], [50_000, 20], [Infinity, 50]] as const;
const SLAB_PICK = [10_000, 40_000, 75_000]; // investment to show when a slab row is clicked
const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const shell = "group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/5 dark:bg-zinc-900/40";
const slider = "mt-3 w-full cursor-pointer accent-brand dark:accent-indigo-400";

function Head({ icon, title, tag, price, per }: { icon: LucideIcon; title: string; tag: string; price: string; per: string }) {
  return (
    <>
      <span aria-hidden className="pointer-events-none absolute -top-20 -right-20 size-48 rounded-full bg-brand/10 opacity-0 blur-3xl transition duration-500 group-hover:opacity-100 dark:bg-indigo-500/20" />
      <IconTile icon={icon} />
      <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">{title}</h3>
      <p className="text-sm text-zinc-500 dark:text-zinc-400">{tag}</p>
      <p className="mt-4 flex flex-wrap items-baseline gap-x-2">
        <span className="text-3xl font-bold tracking-tight text-brand dark:text-indigo-300">{price}</span>
        <span className="text-sm text-zinc-500 dark:text-zinc-400">{per}</span>
      </p>
    </>
  );
}

function Features({ items, icons }: { items: string[]; icons: LucideIcon[] }) {
  return (
    <ul className="mt-6 space-y-1 border-t border-zinc-100 pt-5 dark:border-zinc-800">
      {items.map((text, i) => {
        const Icon = icons[i];
        return (
          <li key={text} className="group/f flex items-center gap-3 rounded-xl px-2 py-1.5 text-sm text-zinc-700 transition hover:bg-brand/5 dark:text-zinc-300 dark:hover:bg-indigo-500/10">
            <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-emerald-500/10 text-emerald-600 transition duration-300 group-hover/f:scale-110 group-hover/f:-rotate-6 dark:text-emerald-400">
              <Icon className="size-4" />
            </span>
            {text}
          </li>
        );
      })}
    </ul>
  );
}

export default function PlanCards() {
  const t = useT(TEXT);
  const [profit, setProfit] = useState(750);
  const [invest, setInvest] = useState(30_000);
  const slab = SLABS.findIndex(([cap]) => invest <= cap);
  const i = t.individual, b = t.business;

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2">
        <div className={`${shell} border-zinc-200 hover:border-brand/30 dark:border-zinc-800 dark:hover:border-indigo-500/30`}>
          <Head icon={User} title={i.title} tag={i.tag} price={i.price} per={i.per} />
          <div className="mt-5 rounded-xl bg-brand/5 p-4 dark:bg-indigo-500/10">
            <p className="flex justify-between text-sm text-zinc-600 dark:text-zinc-300">
              {i.calc} <b className="text-zinc-900 dark:text-white">{rupees(profit)}</b>
            </p>
            <input type="range" min={0} max={10_000} step={50} value={profit} onChange={(e) => setProfit(+e.target.value)} aria-label={i.calc} className={slider} />
            <p aria-live="polite" className="mt-2 text-center text-lg font-semibold text-brand dark:text-indigo-300">{i.result(Math.floor(profit / 100))}</p>
          </div>
          <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">{i.note}</p>
          <Features items={i.features} icons={INDIVIDUAL_ICONS} />
        </div>

        <div className={`${shell} border-brand/40 ring-4 ring-brand/5 dark:border-indigo-500/40`}>
          <Head icon={BriefcaseBusiness} title={b.title} tag={b.tag} price={b.price} per={b.per} />
          <div className="mt-5 rounded-xl bg-brand/5 p-4 dark:bg-indigo-500/10">
            <p className="flex justify-between text-sm text-zinc-600 dark:text-zinc-300">
              {b.calc} <b className="text-zinc-900 dark:text-white">{rupees(invest)}</b>
            </p>
            <input type="range" min={1_000} max={1_00_000} step={1_000} value={invest} onChange={(e) => setInvest(+e.target.value)} aria-label={b.calc} className={slider} />
            <div className="mt-2 space-y-1" aria-live="polite">
              {SLABS.map(([, coins], k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setInvest(SLAB_PICK[k])}
                  aria-pressed={k === slab}
                  className={`flex w-full justify-between rounded-lg px-3 py-1.5 text-sm transition ${k === slab ? "scale-[1.02] bg-brand font-semibold text-white shadow-md shadow-brand/20 dark:bg-indigo-500" : "text-zinc-600 hover:bg-white dark:text-zinc-300 dark:hover:bg-zinc-800"}`}
                >
                  <span>{b.tiers[k]}</span><span>{b.coins(coins)}</span>
                </button>
              ))}
              <p className="flex justify-between border-t border-brand/15 px-3 pt-2 text-sm text-zinc-600 dark:text-zinc-300">
                <span className="flex items-center gap-1.5"><HandHeart className="size-4 text-emerald-600 dark:text-emerald-400" />{b.ngo}</span>
                <b>{b.coins(4)}</b>
              </p>
            </div>
          </div>
          <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">{b.note}</p>
          <Features items={b.features} icons={BUSINESS_ICONS} />
        </div>
      </div>
      <p className="mt-4 flex items-center justify-center gap-1.5 text-sm text-zinc-500 dark:text-zinc-400">
        <Coins className="size-4" />{t.coin}
      </p>
    </>
  );
}
