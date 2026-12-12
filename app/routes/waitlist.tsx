import { BriefcaseBusiness, Check, Clock, Coins, Crown, Gem, Gift, HandHeart, Headset, Landmark, Lock, PiggyBank, User, Wallet, Zap, type LucideIcon } from "lucide-react";
import { useState } from "react";
import Steps from "../components/Steps";
import { Captcha, Field, FormError, Honeypot, inputClass, mobileRule, nameRule, SubmitButton, Success } from "../components/FormField";
import { useFormSubmit } from "../components/useFormSubmit";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import SmartLink from "../components/SmartLink";
import { seo } from "../site";
import { useT } from "../i18n";
import TEXT from "../content/waitlist";
import COMMON from "../content/common";

export const meta = ({ location }: { location: { pathname: string } }) => seo(location.pathname);

// `value` is what gets stored (ASCII, matches firestore.rules). Notes come from content/waitlist.ts in the same order.
const BUDGETS: { icon: LucideIcon; label?: string; value: string }[] = [
  { icon: PiggyBank, label: "₹50K – ₹1L", value: "Rs 50,000 - Rs 1,00,000" },
  { icon: Wallet, label: "₹1L – ₹2.5L", value: "Rs 1,00,000 - Rs 2,50,000" },
  { icon: Landmark, label: "₹2.5L – ₹5L", value: "Rs 2,50,000 - Rs 5,00,000" },
  { icon: Gem, label: "₹5L – ₹10L", value: "Rs 5,00,000 - Rs 10,00,000" },
  { icon: Crown, value: "Above Rs 10,00,000" }, // label is translated
];

// Tells us which broker integrations to prioritise. Must match firestore.rules.
const BROKERS = ["Zerodha", "Upstox", "Angel One", "Groww", "ICICI Direct", "HDFC Securities", "Kotak Securities", "Dhan", "5paisa", "Other", "No demat account yet"];

// Stored values (must match firestore.rules); labels and notes come from content/waitlist.ts in the same order.
const TYPES: { icon: LucideIcon; value: string }[] = [
  { icon: User, value: "Individual" },
  { icon: BriefcaseBusiness, value: "Business" },
  { icon: HandHeart, value: "NGO" },
];

const PERK_ICONS = [Zap, Coins, Gift, Headset];

// After a failed submit, move focus to the first field showing an error (once React has rendered the errors).
const focusInvalid = (form: HTMLFormElement) => setTimeout(() => form.querySelector<HTMLElement>('[aria-invalid="true"], fieldset[aria-describedby] input')?.focus());

type Key = "name" | "mobile" | "accountType" | "broker" | "budget";
const EMPTY: Record<Key, string> = { name: "", mobile: "", accountType: "", broker: "", budget: "" };

export default function Waitlist() {
  const t = useT(TEXT);
  const common = useT(COMMON).form;
  const RULES: Record<Key, (v: string) => string | undefined> = {
    name: (v) => nameRule(v, common),
    mobile: (v) => mobileRule(v, common),
    accountType: (v) => (TYPES.some((x) => x.value === v) ? undefined : t.err.type),
    broker: (v) => (BROKERS.includes(v) ? undefined : t.err.broker),
    budget: (v) => (BUDGETS.some((b) => b.value === v) ? undefined : t.err.budget),
  };
  const brokerLabel = (b: string) => (b === "Other" ? t.brokerOther : b === "No demat account yet" ? t.brokerNone : b);
  // The mobile number is the entry ID, so the database refuses a second sign-up from the same number.
  const { status, onSubmit, reset } = useFormSubmit(
    "waitlist",
    (data) => (data.set("mobile", `+91${data.get("mobile")}`), data.set("name", String(data.get("name")).replace(/\s+/g, " "))),
    (data) => String(data.get("mobile")).slice(-10),
  );
  const [human, setHuman] = useState(false);
  const [tried, setTried] = useState(false);
  const [values, setValues] = useState(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<Key, boolean>>>({});

  const errors = Object.fromEntries((Object.keys(RULES) as Key[]).map((k) => [k, RULES[k](values[k].trim())])) as Record<Key, string | undefined>;
  const ready = Object.values(errors).every((e) => !e) && human;
  const shown = (k: Key) => (touched[k] ? errors[k] : undefined);
  const set = (k: Key, v: string) => setValues((s) => ({ ...s, [k]: v }));

  const field = (k: Key) => ({
    id: k,
    name: k,
    required: true,
    value: values[k],
    onBlur: () => setTouched((t) => ({ ...t, [k]: true })),
    "aria-invalid": !!shown(k),
    "aria-describedby": shown(k) ? `${k}-error` : undefined,
  });

  // Icon inside the input; turns green once the value is valid.
  const Lead = ({ k, icon: Icon }: { k: Key; icon: LucideIcon }) => {
    const ok = values[k] && !errors[k];
    return ok ? (
      <Check className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-emerald-500" />
    ) : (
      <Icon className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-zinc-400" />
    );
  };

  // Small selectable cards (radio group) for a one-of-a-few choice.
  const cards = ({ k, legend, items, grid, item = "" }: { k: Key; legend: string; items: { icon: LucideIcon; value: string; label: string; note: string }[]; grid: string; item?: string }) => (
    <fieldset aria-describedby={shown(k) ? `${k}-error` : undefined}>
      <legend className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
        {legend} <span className="text-zinc-400">*</span>
      </legend>
      <div className={`grid gap-2 sm:gap-3 ${grid}`}>
        {items.map(({ icon: Icon, value, label, note }) => (
          <label
            key={value}
            className={`group relative flex cursor-pointer flex-col items-center gap-2 rounded-2xl border border-zinc-200 px-2 py-4 sm:p-4 text-center transition hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-lg hover:shadow-brand/5 has-checked:border-brand has-checked:bg-brand/5 has-checked:ring-4 has-checked:ring-brand/10 has-focus-visible:ring-4 has-focus-visible:ring-brand/20 dark:border-zinc-800 dark:has-checked:border-indigo-400 dark:has-checked:bg-indigo-500/10 ${item}`}
          >
            <input
              type="radio"
              name={k}
              value={value}
              checked={values[k] === value}
              onChange={() => (set(k, value), setTouched((t) => ({ ...t, [k]: true })))}
              className="peer sr-only"
            />
            <span className="grid size-10 place-items-center rounded-xl max-[439px]:group-[.row]:row-span-2 bg-zinc-100 text-zinc-500 transition group-hover:scale-110 group-hover:-rotate-6 group-hover:text-brand peer-checked:scale-110 peer-checked:bg-brand peer-checked:text-white dark:bg-zinc-800 dark:text-zinc-400 dark:peer-checked:bg-indigo-500">
              <Icon className="size-5" />
            </span>
            <span className="text-xs font-semibold whitespace-nowrap text-zinc-900 sm:text-sm max-[439px]:group-[.row]:self-end dark:text-white">{label}</span>
            <span className="text-xs text-zinc-500 max-[439px]:group-[.row]:col-start-2 max-[439px]:group-[.row]:self-start">{note}</span>
            <Check className="absolute top-2.5 right-2.5 size-4 scale-0 rounded-full bg-brand p-0.5 text-white transition peer-checked:scale-100 dark:bg-indigo-500" />
          </label>
        ))}
      </div>
      {shown(k) && <p id={`${k}-error`} className="mt-1.5 text-xs text-red-600 dark:text-red-400">{shown(k)}</p>}
    </fieldset>
  );

  return (
    <>
      <PageHero title={t.hero.title} subtitle={t.hero.subtitle} />
      <Section className="pt-4 md:pt-6">
        <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-2xl shadow-brand/5 lg:grid-cols-[2fr_3fr] dark:border-zinc-800 dark:bg-zinc-900/60">
          <aside className="relative order-last overflow-hidden lg:order-none bg-linear-to-br from-brand to-indigo-400 p-8 text-white md:p-10">
            <span aria-hidden className="absolute -top-24 -right-24 size-64 animate-float rounded-full bg-white/10 blur-2xl" />
            <h2 className="text-2xl font-semibold tracking-tight">{t.why}</h2>
            <p className="mt-2 text-sm text-indigo-100">{t.whySub}</p>
            <ul className="mt-8 space-y-5">
              {t.perks.map(([title, text], i) => [PERK_ICONS[i], title, text] as const).map(([Icon, title, text]) => (
                <li key={title} className="group flex gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/15 transition group-hover:scale-110 group-hover:-rotate-6">
                    <Icon className="size-5" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">{title}</span>
                    <span className="block text-sm text-indigo-100">{text}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-10 flex items-center gap-2 text-xs text-indigo-100">
              <Lock className="size-3.5" /> {t.privacy}
            </p>
          </aside>

          <div className="p-8 md:p-10">
            {status === "done" ? (
              <Success title={t.doneTitle}>{t.doneText}</Success>
            ) : status === "duplicate" ? (
              <Success title={t.dupTitle} icon={Clock} tone="text-brand dark:text-indigo-400">
                {t.dupText}
                <button
                  type="button"
                  onClick={() => (reset(), set("mobile", ""), setTouched((s) => ({ ...s, mobile: false })))}
                  className="mt-6 block w-full text-sm font-medium text-zinc-900 underline hover:text-brand dark:text-white"
                >
                  {t.dupOther}
                </button>
              </Success>
            ) : (
              <form
                onSubmit={(e) =>
                  ready && status !== "sending"
                    ? onSubmit(e)
                    : (e.preventDefault(), setTouched({ name: true, mobile: true, accountType: true, broker: true, budget: true }), setTried(true), focusInvalid(e.currentTarget))
                } noValidate className="space-y-5">
                <Field label={common.fullName} htmlFor="name" error={shown("name")}>
                  <div className="relative">
                    <Lead k="name" icon={User} />
                    <input {...field("name")} onChange={(e) => set("name", e.target.value)} maxLength={60} autoComplete="name" placeholder={common.namePlaceholder} className={`${inputClass} pl-10`} />
                  </div>
                </Field>

                <Field label={common.mobile} htmlFor="mobile" error={shown("mobile")}>
                  <div className="flex">
                    <span className="grid place-items-center rounded-l-xl border border-r-0 border-zinc-200 bg-zinc-50 px-3 text-sm text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                      +91
                    </span>
                    <input
                      {...field("mobile")}
                      onChange={(e) => set("mobile", e.target.value.replace(/\D/g, ""))}
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      autoComplete="tel-national"
                      placeholder="9876543210"
                      className={`${inputClass} rounded-l-none`}
                    />
                  </div>
                </Field>

                {cards({ k: "accountType", legend: t.type, items: TYPES.map((x, i) => ({ ...x, label: t.types[i][0], note: t.types[i][1] })), grid: "grid-cols-1 min-[440px]:grid-cols-3",
                  item: "row max-[439px]:grid max-[439px]:grid-cols-[auto_1fr] max-[439px]:gap-x-3 max-[439px]:gap-y-0 max-[439px]:px-4 max-[439px]:py-3 max-[439px]:text-left" })}

                <Field label={t.broker} htmlFor="broker" error={shown("broker")}>
                  <select {...field("broker")} onChange={(e) => (set("broker", e.target.value), setTouched((t) => ({ ...t, broker: true })))} className={inputClass}>
                    <option value="" disabled>{t.brokerPlaceholder}</option>
                    {BROKERS.map((b) => <option key={b} value={b}>{brokerLabel(b)}</option>)}
                  </select>
                </Field>

                {cards({
                  k: "budget",
                  legend: t.budget,
                  items: BUDGETS.map((b, i) => ({ ...b, label: b.label ?? t.budgetAbove, note: t.budgetNotes[i] })),
                  grid: "grid-cols-2 sm:grid-cols-6",
                  item: "last:col-span-2 sm:col-span-2 sm:first:col-span-3 sm:nth-2:col-span-3",
                })}


                <Captcha onValid={setHuman} force={tried} />
                <Honeypot />
                <FormError status={status} />
                <SubmitButton status={status}>{t.join}</SubmitButton>
                {!ready && <p className="text-center text-xs text-zinc-400">{t.incomplete}</p>}

                <div className="space-y-1 text-center">
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {t.agree[0]}
                    <SmartLink to="/privacy-policy/" className="underline hover:text-brand">{t.agree[1]}</SmartLink>
                    {t.agree[2]}
                  </p>
                  <p className="text-xs text-zinc-400">{t.risk}</p>
                </div>
              </form>
            )}
          </div>
        </div>
      </Section>

      <Section title={t.next.title} subtitle={t.next.subtitle}>
        <Steps steps={t.next.steps.map(([title, text]) => ({ title, text }))} />
      </Section>
    </>
  );
}
