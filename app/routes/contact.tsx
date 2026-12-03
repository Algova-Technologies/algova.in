import { Bug, CircleCheck, CircleX, Handshake, Headset, RefreshCw, ShieldAlert, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import Faq, { faqLd } from "../components/Faq";
import { Field, FormError, Honeypot, inputClass, mobileRule, nameRule, SubmitButton, Success } from "../components/FormField";
import IconBox from "../components/IconBox";
import PageHero from "../components/PageHero";
import { CtaStrip, CtaTiles } from "../components/WaitlistCta";
import Section from "../components/Section";
import { useFormSubmit } from "../components/useFormSubmit";
import { langOf, seo } from "../site";
import { useT } from "../i18n";
import TEXT from "../content/contact";
import COMMON from "../content/common";

export const meta = ({ location }: { location: { pathname: string } }) => [...seo(location.pathname), faqLd(TEXT[langOf(location.pathname)].faq.items)];

// Stored values (must match firestore.rules); labels come from content/contact.ts in the same order.
const TOPICS = ["General question", "Account & app support", "Privacy & data request", "Partnership", "Security report", "Grievance"];

type Key = "name" | "mobile" | "topic" | "message" | "captcha";
const KEYS: Key[] = ["name", "mobile", "topic", "message", "captcha"];
const ID: Record<Key, string> = { name: "name", mobile: "mobile", topic: "topic", message: "message-text", captcha: "captcha" };

const SIDE_ICONS = [Headset, ShieldCheck, Handshake];

const digit = () => 1 + Math.floor(Math.random() * 9);
const EMPTY: Record<Key, string> = { name: "", mobile: "", topic: "", message: "", captcha: "" };

export default function Contact() {
  const t = useT(TEXT);
  const f = t.form;
  const common = useT(COMMON).form;
  // Every field is mandatory. Firestore rules repeat the essential checks, so the database stays clean even if this is bypassed.
  const RULES: Record<Exclude<Key, "captcha">, (v: string) => string | undefined> = {
    name: (v) => nameRule(v, common),
    mobile: (v) => mobileRule(v, common),
    topic: (v) => (TOPICS.includes(v) ? undefined : f.err.topic),
    message: (v) =>
      !v ? f.err.messageEmpty
      : v.length < 3 ? f.err.messageShort(v.length)
      : v.length > 500 ? f.err.messageLong(v.length)
      : /(.)\1{9,}/.test(v) ? f.err.repeated
      : undefined,
  };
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
        ? !v ? f.err.captchaEmpty : sum && Number(v) === sum[0] + sum[1] ? undefined : f.err.captchaWrong
        : RULES[k](v);
  }
  if (!errors.mobile && usedMobiles.includes(values.mobile))
    errors.mobile = f.err.duplicate;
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
      <PageHero title={t.hero.title} subtitle={t.hero.subtitle} />

      <Section id="message" title={f.title} subtitle={f.subtitle}>
        <div className="grid items-start gap-10 lg:grid-cols-[3fr_2fr]">
          <div className="rounded-2xl border border-zinc-200 p-8 dark:border-zinc-700">
            {status === "done" ? (
              <Success title={f.sentTitle}>{f.sentText}</Success>
            ) : (
              <form onSubmit={submit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label={common.fullName} htmlFor="name" error={shown("name")}>
                    <input {...field("name")} maxLength={60} autoComplete="name" placeholder={common.namePlaceholder} />
                  </Field>
                  <Field label={common.mobile} htmlFor="mobile" error={shown("mobile")}>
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
                <Field label={f.topic} htmlFor="topic" error={shown("topic")}>
                  <select {...field("topic")}>
                    <option value="" disabled>{f.topicPlaceholder}</option>
                    {TOPICS.map((v, i) => <option key={v} value={v}>{f.topics[i]}</option>)}
                  </select>
                </Field>
                <Field label={f.message} htmlFor="message-text" error={shown("message")}>
                  <div className="relative">
                    <textarea
                      {...field("message")}
                      className={`${inputClass} pb-7`}
                      maxLength={500}
                      rows={6}
                      placeholder={f.messagePlaceholder}
                    />
                    <span className="pointer-events-none absolute right-3 bottom-2.5 text-xs text-zinc-400">{values.message.length}/500</span>
                  </div>
                </Field>
                <Field htmlFor="captcha" error={shown("captcha")} label={f.captcha(sum ? `${sum[0]} + ${sum[1]}` : "…")}>
                  <div className="flex gap-2">
                    <input {...field("captcha")} className={`${inputClass} max-w-32`} inputMode="numeric" maxLength={2} autoComplete="off" placeholder={f.answer} />
                    <button
                      type="button"
                      onClick={newCaptcha}
                      aria-label={f.newQuestion}
                      className="grid size-11 shrink-0 place-items-center rounded-xl border border-zinc-200 text-zinc-500 transition hover:text-zinc-900 dark:border-zinc-800 dark:hover:text-white"
                    >
                      <RefreshCw className="size-4" />
                    </button>
                  </div>
                </Field>
                <Honeypot />
                <FormError status={status} />
                <SubmitButton status={status} disabled={!ready}>{f.send}</SubmitButton>
                <p className="text-center text-sm text-zinc-400">
                  {ready ? f.safeNote : f.incomplete}
                </p>
              </form>
            )}
          </div>

          <div className="space-y-8">
            {t.side.map(([title, text], i) => <IconBox key={title} icon={SIDE_ICONS[i]} title={title}>{text}</IconBox>)}
            <IconBox icon={Bug} title={t.security.title}>
              {t.security.text[0]}<a href="#security" className="text-brand hover:underline">{t.security.text[1]}</a>{t.security.text[2]}
            </IconBox>
          </div>
        </div>
      </Section>

      <Section title={t.before.title} subtitle={t.before.subtitle}>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-zinc-200 p-8 dark:border-zinc-700">
            <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-white">{t.before.include}</h3>
            <ul className="list-disc space-y-2 pl-5 text-zinc-500 dark:text-zinc-400">
              {t.before.includeItems.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl border border-zinc-200 p-8 dark:border-zinc-800">
            <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-zinc-900 dark:text-white">
              <ShieldAlert className="size-4 text-amber-500" /> {t.before.safe}
            </h3>
            <ul className="list-disc space-y-2 pl-5 text-zinc-600 dark:text-zinc-400">
              {t.before.safeItems.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
        </div>
      </Section>

      <CtaStrip text={t.strip.text} sub={t.strip.sub} />

      <Section id="security" title={t.disclosure.title} subtitle={t.disclosure.subtitle}>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-zinc-200 p-8 dark:border-zinc-800">
            <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-white">{t.disclosure.inScope}</h3>
            <ul className="space-y-3">{t.disclosure.inItems.map((x) => <li key={x} className="flex gap-2"><CircleCheck className="mt-1 size-4 shrink-0 text-emerald-500" />{x}</li>)}</ul>
          </div>
          <div className="rounded-2xl border border-zinc-200 p-8 dark:border-zinc-800">
            <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-white">{t.disclosure.outScope}</h3>
            <ul className="space-y-3">{t.disclosure.outItems.map((x) => <li key={x} className="flex gap-2"><CircleX className="mt-1 size-4 shrink-0 text-red-500" />{x}</li>)}</ul>
          </div>
          <div className="rounded-2xl border border-zinc-200 p-8 dark:border-zinc-800">
            <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-white">{t.disclosure.rules}</h3>
            <ul className="list-disc space-y-2 pl-5">{t.disclosure.ruleItems.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </div>
        <p className="mx-auto mt-8 max-w-3xl text-left text-zinc-500 sm:text-center dark:text-zinc-400">
          {t.disclosure.text}
        </p>
      </Section>

      <Section title={t.faq.title} subtitle={t.faq.subtitle}>
        <div className="mx-auto max-w-3xl"><Faq items={t.faq.items} /></div>
      </Section>

      <CtaTiles />
    </>
  );
}
