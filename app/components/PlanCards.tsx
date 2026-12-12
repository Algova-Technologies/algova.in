import {
  BriefcaseBusiness, CalendarCheck, Coins, FileText, Gift, GraduationCap, HandHeart, Store, Headset, Lock, MessageCircle, Send, ShieldCheck, User, Users, type LucideIcon,
} from "lucide-react";
import { useState } from "react";
import IconTile from "./IconTile";
import { useT } from "../i18n";
import TEXT from "../content/plans";

// Same order as features in content/plans.ts.
const INDIVIDUAL_ICONS = [ShieldCheck, Gift, CalendarCheck, Users, Send, FileText, MessageCircle];
const BUSINESS_ICONS = [ShieldCheck, Lock, HandHeart, Gift, Users, FileText, Headset];
// Fee rules mirror algova_webapp_api coins.py fee(): personal pays per full ₹100 of net profit; business by investment slab.
export const SLABS = [[25_000, 10], [50_000, 20], [Infinity, 50]] as const;
export const NONPROFIT_FEE = 4;
// MSME and education pay per full ₹100 of net profit; the app's admin-set rates (fee_msme / fee_education) default to 1.
export const MSME_PER_100 = 1, EDUCATION_PER_100 = 1;
export const n = (x: number) => x.toLocaleString("en-IN");

// Stops the sliders snap to (₹): profit spans "under ₹100 is free" to large wins; investment straddles each business slab.
export const PROFIT = [50, 100, 250, 500, 1_000, 2_500, 5_000, 10_000];
export const INVEST = [10_000, 25_000, 40_000, 50_000, 75_000, 1_00_000];
const short = (x: number) => `₹${new Intl.NumberFormat("en-IN", { notation: "compact", maximumFractionDigits: 1 }).format(x)}`;

/** Snaps to `stops`; ticks under the track, the current one highlighted and clickable. */
export function Slider({ label, stops, value, onChange }: { label: string; stops: number[]; value: number; onChange: (i: number) => void }) {
  const at = (i: number) => `${(i / (stops.length - 1)) * 100}%`;
  return (
    <div>
      <p className="flex justify-between text-sm text-zinc-600 dark:text-zinc-300">{label}<b className="text-zinc-900 dark:text-white">₹{n(stops[value])}</b></p>
      <input type="range" min={0} max={stops.length - 1} step={1} value={value} onChange={(e) => onChange(+e.target.value)} aria-label={label}
        aria-valuetext={`₹${n(stops[value])}`} className="range mt-3 w-full cursor-pointer" />
      <div className="relative mx-[0.875rem] mt-1 h-7">
        {stops.map((v, i) => (
          <button key={v} type="button" tabIndex={-1} onClick={() => onChange(i)} style={{ left: at(i) }}
            className={`absolute top-0 flex -translate-x-1/2 flex-col items-center gap-1 text-[11px] tabular-nums transition ${i === value ? "font-bold text-brand dark:text-indigo-300" : "text-zinc-400 hover:text-zinc-600 dark:text-zinc-500"}`}>
            <span className={`h-1.5 w-px ${i <= value ? "bg-brand dark:bg-indigo-400" : "bg-current"}`} />{short(v)}
          </button>
        ))}
      </div>
    </div>
  );
}

const SLAB_PICK = [0, 2, 4]; // INVEST stop to show when a slab row is clicked

const shell = "group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/5 dark:bg-zinc-900/40";

function Head({ icon, title, tag, price, per }: { icon: LucideIcon; title: string; tag: string; price: string; per: string }) {
  return (
    <>
      <span aria-hidden className="pointer-events-none absolute -top-20 -right-20 size-48 rounded-full bg-brand/10 opacity-0 blur-3xl transition group-hover:opacity-100 dark:bg-indigo-500/20" />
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
            <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-emerald-500/10 text-emerald-600 transition group-hover/f:scale-110 group-hover/f:-rotate-6 dark:text-emerald-400">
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
  const [pi, setPi] = useState(3);
  const [ii, setIi] = useState(2);
  const slab = SLABS.findIndex(([cap]) => INVEST[ii] <= cap);
  const i = t.individual, b = t.business;

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2">
        <div className={`${shell} border-zinc-200 hover:border-brand/30 dark:border-zinc-800 dark:hover:border-indigo-500/30`}>
          <Head icon={User} title={i.title} tag={i.tag} price={i.price} per={i.per} />
          <div className="mt-5 rounded-xl bg-brand/5 p-4 dark:bg-indigo-500/10">
            <Slider label={i.calc} stops={PROFIT} value={pi} onChange={setPi} />
            <p aria-live="polite" className="mt-2 text-center text-lg font-semibold text-brand dark:text-indigo-300">{i.result(Math.floor(PROFIT[pi] / 100))}</p>
          </div>
          <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">{i.note}</p>
          <Features items={i.features} icons={INDIVIDUAL_ICONS} />
        </div>

        <div className={`${shell} border-brand/40 ring-4 ring-brand/5 dark:border-indigo-500/40`}>
          <Head icon={BriefcaseBusiness} title={b.title} tag={b.tag} price={b.price} per={b.per} />
          <div className="mt-5 rounded-xl bg-brand/5 p-4 dark:bg-indigo-500/10">
            <Slider label={b.calc} stops={INVEST} value={ii} onChange={setIi} />
            <div className="mt-2 space-y-2" aria-live="polite">
              <div className="grid grid-cols-3 gap-2">
                {SLABS.map(([, coins], k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setIi(SLAB_PICK[k])}
                    aria-pressed={k === slab}
                    className={`flex flex-col items-center gap-0.5 rounded-lg border px-2 py-2 text-center transition hover:-translate-y-0.5 ${k === slab ? "border-brand bg-brand text-white shadow-md shadow-brand/20 dark:border-indigo-500 dark:bg-indigo-500" : "border-zinc-200 bg-white text-zinc-600 hover:border-brand/40 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"}`}
                  >
                    <span className="text-base font-bold tabular-nums">{b.coins(coins)}</span>
                    <span className={`text-[11px] leading-tight ${k === slab ? "opacity-90" : "text-zinc-500 dark:text-zinc-400"}`}>{b.tiers[k]}</span>
                  </button>
                ))}
              </div>
              {([[HandHeart, b.ngo, b.coins(NONPROFIT_FEE)], [Store, b.msme, b.per100(MSME_PER_100)], [GraduationCap, b.edu, b.per100(EDUCATION_PER_100)]] as const).map(([Icon, label, price], k) => (
                <p key={label} className={`flex justify-between gap-3 px-3 pt-2 text-sm text-zinc-600 dark:text-zinc-300 ${k ? "" : "border-t border-brand/15"}`}>
                  <span className="flex items-center gap-1.5"><Icon className="size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />{label}</span>
                  <b className="text-right whitespace-nowrap">{price}</b>
                </p>
              ))}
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
