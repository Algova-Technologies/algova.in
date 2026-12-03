import { Bug, CircleCheck, CircleX, Handshake, Headset, RefreshCw, ShieldAlert, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import Faq, { faqLd, type QA } from "../components/Faq";
import { Field, FormError, Honeypot, inputClass, SubmitButton, Success } from "../components/FormField";
import IconBox from "../components/IconBox";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import { useFormSubmit } from "../components/useFormSubmit";
import { seo } from "../site";

const FAQ: QA[] = [
  ["What is the best way to reach Algova?", "Send us a message using the contact form on this page. Choose the topic that fits your question so it reaches the right team."],
  ["Will Algova ever ask for my password or OTP?", "Never. Algova will never ask for your broker password, OTP, PIN or bank details. Report any such request to us through the contact form."],
  ["I want to join Algova. Where do I start?", "Join the waitlist with your name, mobile number, email and approximate investment budget, and we'll reach out when your spot opens."],
];

export const meta = () => [...seo("/contact"), faqLd(FAQ)];

const TOPICS = ["General question", "Account & app support", "Privacy & data request", "Partnership", "Security report", "Grievance"];

type Key = "name" | "mobile" | "topic" | "message" | "captcha";
const KEYS: Key[] = ["name", "mobile", "topic", "message", "captcha"];
const ID: Record<Key, string> = { name: "name", mobile: "mobile", topic: "topic", message: "message-text", captcha: "captcha" };

// Every field is mandatory. Firestore rules repeat the essential checks, so the database stays clean even if this is bypassed.
const RULES: Record<Exclude<Key, "captcha">, (v: string) => string | undefined> = {
  name: (v) =>
    !v ? "Please enter your full name."
    : v.length < 2 || v.length > 60 ? "Name must be 2 to 60 characters."
    : !/^\p{L}+(?:[ .'-]+\p{L}+)*\.?$/u.test(v) ? "Use letters only, with spaces, dots, apostrophes or hyphens between words."
    : undefined,
  mobile: (v) =>
    !v ? "Please enter your mobile number."
    : !/^\d{10}$/.test(v) ? `Mobile number must be 10 digits (${v.length}/10).`
    : !/^[6-9]/.test(v) ? "Indian mobile numbers start with 6, 7, 8 or 9."
    : /^(\d)\1{9}$/.test(v) ? "Please enter a real mobile number."
    : undefined,
  topic: (v) => (TOPICS.includes(v) ? undefined : "Please choose a topic."),
  message: (v) =>
    !v ? "Please write your message."
    : v.length < 3 ? `Please write at least 3 characters (${v.length}/3).`
    : v.length > 500 ? `Message can be at most 500 characters (${v.length}/500).`
    : /(.)\1{9,}/.test(v) ? "Please remove repeated characters."
    : undefined,
};

const SEC_IN = ["algova.in and its subdomains", "The Algova Android app", "Algova APIs used by the website and app"];
const SEC_OUT = [
  "Denial-of-service or load testing",
  "Social engineering, phishing or physical attacks",
  "Third-party services and brokers we integrate with",
  "Automated scanner reports without a working proof of concept",
];
const SEC_RULES = [
  "Only test accounts you own or may use.",
  "Don't access, change or delete others' data.",
  "Don't disrupt services or place real trades.",
  "Comply with the Information Technology Act, 2000.",
];

const digit = () => 1 + Math.floor(Math.random() * 9);
const EMPTY: Record<Key, string> = { name: "", mobile: "", topic: "", message: "", captcha: "" };

export default function Contact() {
  // The mobile number is the entry ID, so the database refuses a second message from the same number.
  const { status, onSubmit } = useFormSubmit(
    "contact",
    (d) => {
      d.delete("captcha"); // checked here only, never sent
      d.set("mobile", `+91${d.get("mobile")}`);
    },
    (d) => String(d.get("mobile")).slice(-10),
  );
  const [values, setValues] = useState(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<Key, boolean>>>({});
  const [sum, setSum] = useState<[number, number] | null>(null); // set after hydration (prerendered page)
  const [usedMobiles, setUsedMobiles] = useState<string[]>([]);

  const newCaptcha = () => {
    setSum([digit(), digit()]);
    setValues((v) => ({ ...v, captcha: "" }));
  };
  useEffect(newCaptcha, []);

  // A number the database refused stays blocked in this form.
  useEffect(() => {
    if (status === "duplicate") {
      setUsedMobiles((m) => [...m, values.mobile]);
      setTouched((t) => ({ ...t, mobile: true }));
    }
  }, [status]);

  const errors = {} as Record<Key, string | undefined>;
  for (const k of KEYS) {
    const v = values[k].trim();
    errors[k] =
      k === "captcha"
        ? !v ? "Please answer the question." : sum && Number(v) === sum[0] + sum[1] ? undefined : "That answer isn't right."
        : RULES[k](v);
  }
  if (!errors.mobile && usedMobiles.includes(values.mobile))
    errors.mobile = "We've already received a message from this mobile number. Our team will get back to you soon.";
  const ready = KEYS.every((k) => !errors[k]) && !!sum;

  const field = (k: Key) => ({
    id: ID[k],
    name: k,
    required: true,
    value: values[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const v = k === "mobile" || k === "captcha" ? e.target.value.replace(/\D/g, "") : e.target.value;
      setValues((s) => ({ ...s, [k]: v }));
      if (k === "topic") setTouched((t) => ({ ...t, topic: true }));
    },
    onBlur: () => setTouched((t) => ({ ...t, [k]: true })),
    "aria-invalid": !!(touched[k] && errors[k]),
    "aria-describedby": touched[k] && errors[k] ? `${ID[k]}-error` : undefined,
    className: inputClass,
  });
  const shown = (k: Key) => (touched[k] ? errors[k] : undefined);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    if (!ready || status === "sending") {
      e.preventDefault(); // locked until every field is valid
      setTouched(Object.fromEntries(KEYS.map((k) => [k, true])));
      return;
    }
    onSubmit(e);
  };

  return (
    <>
      <PageHero title="Contact Algova" subtitle="Hi, we're always here to help you!" />

      <Section id="message" title="Send Us a Message" subtitle="We'll get back to you as soon as we can">
        <div className="grid items-start gap-10 lg:grid-cols-[3fr_2fr]">
          <div className="rounded-2xl border border-zinc-200 p-8 dark:border-zinc-700">
            {status === "done" ? (
              <Success title="Message sent!">Thank you for writing to us. Our team will get back to you soon.</Success>
            ) : (
              <form onSubmit={submit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Full Name" htmlFor="name" error={shown("name")}>
                    <input {...field("name")} maxLength={60} autoComplete="name" placeholder="e.g. Rahul Sharma" />
                  </Field>
                  <Field label="Mobile Number" htmlFor="mobile" error={shown("mobile")}>
                    <div className="flex">
                      <span className="grid place-items-center rounded-l-xl border border-r-0 border-zinc-200 bg-zinc-50 px-3 text-sm text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                        +91
                      </span>
                      <input
                        {...field("mobile")}
                        className={`${inputClass} rounded-l-none`}
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        autoComplete="tel-national"
                        placeholder="9876543210"
                      />
                    </div>
                  </Field>
                </div>
                <Field label="Topic" htmlFor="topic" error={shown("topic")}>
                  <select {...field("topic")}>
                    <option value="" disabled>Select a topic</option>
                    {TOPICS.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </Field>
                <Field label="Message" htmlFor="message-text" error={shown("message")}>
                  <div className="relative">
                    <textarea
                      {...field("message")}
                      className={`${inputClass} pb-7`}
                      maxLength={500}
                      rows={6}
                      placeholder="Describe your question or issue in a few sentences. Please don't include passwords, OTPs or bank details."
                    />
                    <span className="pointer-events-none absolute right-3 bottom-2.5 text-xs text-zinc-400">{values.message.length}/500</span>
                  </div>
                </Field>
                <Field htmlFor="captcha" error={shown("captcha")} label={<>Security check: what is {sum ? `${sum[0]} + ${sum[1]}` : "…"}?</>}>
                  <div className="flex gap-2">
                    <input {...field("captcha")} className={`${inputClass} max-w-32`} inputMode="numeric" maxLength={2} autoComplete="off" placeholder="Answer" />
                    <button
                      type="button"
                      onClick={newCaptcha}
                      aria-label="Show a different question"
                      className="grid size-11 shrink-0 place-items-center rounded-xl border border-zinc-200 text-zinc-500 transition hover:text-zinc-900 dark:border-zinc-800 dark:hover:text-white"
                    >
                      <RefreshCw className="size-4" />
                    </button>
                  </div>
                </Field>
                <Honeypot />
                <FormError status={status} />
                <SubmitButton status={status} disabled={!ready}>Send Message</SubmitButton>
                <p className="text-center text-sm text-zinc-400">
                  {ready ? "Please don't include passwords, OTPs or bank details in your message." : "Complete all fields correctly to send your message."}
                </p>
              </form>
            )}
          </div>

          <div className="space-y-8">
            <IconBox icon={Headset} title="Customer support">Questions about your account, the app, trades or reports.</IconBox>
            <IconBox icon={ShieldCheck} title="Privacy & grievances">Data requests, privacy questions and grievances about our service.</IconBox>
            <IconBox icon={Handshake} title="Partnerships">Brokers, media and organisations that want to work with us.</IconBox>
            <IconBox icon={Bug} title="Security reports">Found a vulnerability? Choose "Security report" and read our <a href="#security" className="text-brand hover:underline">disclosure policy</a>.</IconBox>
          </div>
        </div>
      </Section>

      <Section title="Before You Write" subtitle="Help us resolve your query faster">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-zinc-200 p-8 dark:border-zinc-700">
            <h3 className="mb-4 text-base font-semibold text-zinc-900 dark:text-white">Include these details</h3>
            <ul className="list-disc space-y-2 pl-5 text-zinc-500 dark:text-zinc-400">
              <li>The mobile number registered with Algova, if you have an account</li>
              <li>A clear description of your question or issue</li>
              <li>The date and time of the trade or event, if relevant</li>
              <li>What you expected to happen, and what happened instead</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-zinc-200 p-8 dark:border-zinc-800">
            <h3 className="mb-4 flex items-center gap-2 text-base font-semibold text-zinc-900 dark:text-white">
              <ShieldAlert className="size-4 text-amber-500" /> Stay safe
            </h3>
            <ul className="list-disc space-y-2 pl-5 text-zinc-600 dark:text-zinc-400">
              <li>Never share your broker password, OTP or PIN with anyone, including Algova staff.</li>
              <li>We never ask you to transfer money to a personal account.</li>
              <li>Be wary of anyone promising guaranteed returns in Algova's name.</li>
              <li>Report suspicious messages claiming to be from Algova using the form above.</li>
            </ul>
          </div>
        </div>
      </Section>

      <Section id="security" title="Responsible Disclosure" subtitle="Report a security issue privately">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-zinc-200 p-8 dark:border-zinc-800">
            <h3 className="mb-4 text-base font-semibold text-zinc-900 dark:text-white">In scope</h3>
            <ul className="space-y-3">{SEC_IN.map((t) => <li key={t} className="flex gap-2"><CircleCheck className="mt-1 size-4 shrink-0 text-emerald-500" />{t}</li>)}</ul>
          </div>
          <div className="rounded-2xl border border-zinc-200 p-8 dark:border-zinc-800">
            <h3 className="mb-4 text-base font-semibold text-zinc-900 dark:text-white">Out of scope</h3>
            <ul className="space-y-3">{SEC_OUT.map((t) => <li key={t} className="flex gap-2"><CircleX className="mt-1 size-4 shrink-0 text-red-500" />{t}</li>)}</ul>
          </div>
          <div className="rounded-2xl border border-zinc-200 p-8 dark:border-zinc-800">
            <h3 className="mb-4 text-base font-semibold text-zinc-900 dark:text-white">Rules</h3>
            <ul className="list-disc space-y-2 pl-5">{SEC_RULES.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </div>
        <p className="mx-auto mt-8 max-w-3xl text-center text-zinc-500 dark:text-zinc-400">
          Report through the form above with "Security report" as the topic, including affected URLs or screens, impact and
          reproduction steps. We will acknowledge your report, keep you updated, credit valid findings if you wish, and will not
          pursue legal action against researchers acting in good faith under this policy. Please do not disclose issues publicly
          before they are fixed.
        </p>
      </Section>

      <Section title="FAQ" subtitle="Quick answers">
        <div className="mx-auto max-w-3xl"><Faq items={FAQ} /></div>
      </Section>
    </>
  );
}
