import { Check, Coins, Crown, Gem, Gift, Headset, Landmark, Lock, PiggyBank, User, Wallet, Zap, type LucideIcon } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import Steps from "../components/Steps";
import { Field, FormError, Honeypot, inputClass, mobileRule, nameRule, SubmitButton, Success } from "../components/FormField";
import { useFormSubmit } from "../components/useFormSubmit";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import { seo } from "../site";

export const meta = () => seo("/waitlist");

// `value` is what gets stored (ASCII, matches firestore.rules).
const BUDGETS: { icon: LucideIcon; label: string; note: string; value: string }[] = [
  { icon: PiggyBank, label: "₹50K – ₹1L", note: "Starter", value: "Rs 50,000 - Rs 1,00,000" },
  { icon: Wallet, label: "₹1L – ₹2.5L", note: "Growing", value: "Rs 1,00,000 - Rs 2,50,000" },
  { icon: Landmark, label: "₹2.5L – ₹5L", note: "Established", value: "Rs 2,50,000 - Rs 5,00,000" },
  { icon: Gem, label: "₹5L – ₹10L", note: "Advanced", value: "Rs 5,00,000 - Rs 10,00,000" },
  { icon: Crown, label: "Above ₹10L", note: "Premium", value: "Above Rs 10,00,000" },
];

// Tells us which broker integrations to prioritise. Must match firestore.rules.
const BROKERS = ["Zerodha", "Upstox", "Angel One", "Groww", "ICICI Direct", "HDFC Securities", "Kotak Securities", "Dhan", "5paisa", "Other", "No demat account yet"];

const PERKS: [LucideIcon, string, string][] = [
  [Zap, "Early access", "Be among the first to use Algova when new spots open."],
  [Coins, "Free coins", "Waitlist members are first in line for free joining coins."],
  [Gift, "Joining coupon", "A coupon for our free introductory service period."],
  [Headset, "Guided onboarding", "Our team helps you connect your broker and get set up."],
];

type Key = "name" | "mobile" | "broker" | "budget";
const EMPTY: Record<Key, string> = { name: "", mobile: "", broker: "", budget: "" };
const RULES: Record<Key, (v: string) => string | undefined> = {
  name: nameRule,
  mobile: mobileRule,
  broker: (v) => (BROKERS.includes(v) ? undefined : "Please select your stock broker."),
  budget: (v) => (BUDGETS.some((b) => b.value === v) ? undefined : "Please choose your investment budget."),
};

export default function Waitlist() {
  const { status, onSubmit } = useFormSubmit("waitlist", (data) => data.set("mobile", `+91${data.get("mobile")}`));
  const [values, setValues] = useState(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<Key, boolean>>>({});

  const errors = Object.fromEntries((Object.keys(RULES) as Key[]).map((k) => [k, RULES[k](values[k].trim())])) as Record<Key, string | undefined>;
  const ready = Object.values(errors).every((e) => !e);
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

  return (
    <>
      <PageHero title="Join the Waitlist" subtitle="Be among the first to experience effortless algo trading with Algova." />
      <Section className="pt-4 md:pt-6">
        <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-2xl shadow-brand/5 lg:grid-cols-[2fr_3fr] dark:border-zinc-800 dark:bg-zinc-900/60">
          <aside className="relative order-last overflow-hidden lg:order-none bg-linear-to-br from-brand to-indigo-400 p-8 text-white md:p-10">
            <span aria-hidden className="absolute -top-24 -right-24 size-64 animate-float rounded-full bg-white/10 blur-2xl" />
            <h2 className="text-2xl font-semibold tracking-tight">Why join early?</h2>
            <p className="mt-2 text-sm text-indigo-100">Benefits reserved for our first members.</p>
            <ul className="mt-8 space-y-5">
              {PERKS.map(([Icon, title, text]) => (
                <li key={title} className="group flex gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/15 transition duration-300 group-hover:scale-110 group-hover:-rotate-6">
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
              <Lock className="size-3.5" /> Your details are used only to contact you about Algova.
            </p>
          </aside>

          <div className="p-8 md:p-10">
            {status === "done" ? (
              <Success title="You're on the list!">Thank you for your interest. Our team will reach out to you soon.</Success>
            ) : (
              <form onSubmit={(e) => (ready ? onSubmit(e) : e.preventDefault())} noValidate className="space-y-5">
                <Field label="Full Name" htmlFor="name" error={shown("name")}>
                  <div className="relative">
                    <Lead k="name" icon={User} />
                    <input {...field("name")} onChange={(e) => set("name", e.target.value)} maxLength={60} autoComplete="name" placeholder="e.g. Rahul Sharma" className={`${inputClass} pl-10`} />
                  </div>
                </Field>

                <Field label="Mobile Number" htmlFor="mobile" error={shown("mobile")}>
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

                <Field label="Your Stock Broker" htmlFor="broker" error={shown("broker")}>
                  <select {...field("broker")} onChange={(e) => (set("broker", e.target.value), setTouched((t) => ({ ...t, broker: true })))} className={inputClass}>
                    <option value="" disabled>Select your broker</option>
                    {BROKERS.map((b) => <option key={b}>{b}</option>)}
                  </select>
                </Field>

                <fieldset aria-describedby={shown("budget") ? "budget-error" : undefined}>
                  <legend className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    Approximate Investment Budget <span className="text-zinc-400">*</span>
                  </legend>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-6 sm:gap-3">
                    {BUDGETS.map(({ icon: Icon, label, note, value }) => (
                      <label
                        key={value}
                        className="group relative flex cursor-pointer flex-col items-center gap-2 last:col-span-2 sm:col-span-2 sm:first:col-span-3 sm:nth-2:col-span-3 rounded-2xl border border-zinc-200 px-2 py-4 sm:p-4 text-center transition duration-300 hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-lg hover:shadow-brand/5 has-checked:border-brand has-checked:bg-brand/5 has-checked:ring-4 has-checked:ring-brand/10 has-focus-visible:ring-4 has-focus-visible:ring-brand/20 dark:border-zinc-800 dark:has-checked:border-indigo-400 dark:has-checked:bg-indigo-500/10"
                      >
                        <input
                          type="radio"
                          name="budget"
                          value={value}
                          checked={values.budget === value}
                          onChange={() => (set("budget", value), setTouched((t) => ({ ...t, budget: true })))}
                          className="peer sr-only"
                        />
                        <span className="grid size-10 place-items-center rounded-xl bg-zinc-100 text-zinc-500 transition duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:text-brand peer-checked:scale-110 peer-checked:bg-brand peer-checked:text-white dark:bg-zinc-800 dark:text-zinc-400 dark:peer-checked:bg-indigo-500">
                          <Icon className="size-5" />
                        </span>
                        <span className="text-xs font-semibold whitespace-nowrap text-zinc-900 sm:text-sm dark:text-white">{label}</span>
                        <span className="text-xs text-zinc-500">{note}</span>
                        <Check className="absolute top-2.5 right-2.5 size-4 scale-0 rounded-full bg-brand p-0.5 text-white transition peer-checked:scale-100 dark:bg-indigo-500" />
                      </label>
                    ))}
                  </div>
                  {shown("budget") && <p id="budget-error" className="mt-1.5 text-xs text-red-600 dark:text-red-400">{shown("budget")}</p>}
                </fieldset>

                <Honeypot />
                <FormError status={status} />
                <SubmitButton status={status} disabled={!ready}>Join Waitlist</SubmitButton>
                {!ready && <p className="text-center text-xs text-zinc-400">Fill in all fields correctly to join.</p>}

                <div className="space-y-1 text-center">
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    By joining, you agree to be contacted about Algova as described in our{" "}
                    <Link to="/privacy-policy/" className="underline hover:text-brand">Privacy Policy</Link>.
                  </p>
                  <p className="text-xs text-zinc-400">Investments in the securities market are subject to market risks.</p>
                </div>
              </form>
            )}
          </div>
        </div>
      </Section>

      <Section title="What Happens Next?" subtitle="From waitlist to your first trade">
        <Steps
          steps={[
            { title: "Join the waitlist", text: "Share your name, mobile number, stock broker and approximate investment budget." },
            { title: "We reach out", text: "Our team contacts you when your spot opens and answers any questions." },
            { title: "Set up & connect", text: "Install the app, sign up, and securely connect your broker account." },
          ]}
        />
      </Section>
    </>
  );
}
