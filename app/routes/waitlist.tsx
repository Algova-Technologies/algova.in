import { Coins, Gift, Headset, Zap } from "lucide-react";
import { Link } from "react-router";
import Card from "../components/Card";
import Steps from "../components/Steps";
import { Field, FormError, Honeypot, inputClass as input, SubmitButton, Success } from "../components/FormField";
import { useFormSubmit } from "../components/useFormSubmit";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import { seo } from "../site";

export const meta = () => seo("/waitlist");

const BUDGETS = [
  "Below ₹10,000",
  "₹10,000 – ₹50,000",
  "₹50,000 – ₹1,00,000",
  "₹1,00,000 – ₹5,00,000",
  "Above ₹5,00,000",
];

export default function Waitlist() {
  const { status, onSubmit } = useFormSubmit("waitlist", (data) => data.set("mobile", `+91${data.get("mobile")}`));

  return (
    <>
      <PageHero title="Join the Waitlist" subtitle="Be among the first to experience effortless algo trading with Algova." />
      <Section>
        <div className="mx-auto max-w-xl rounded-2xl border border-zinc-200 p-8 dark:border-zinc-700">
          {status === "done" ? (
            <Success title="You're on the list!">Thank you for your interest. Our team will reach out to you soon.</Success>
          ) : (
            <form onSubmit={onSubmit} className="space-y-5">
              <Field label="Full Name" htmlFor="name">
                <input id="name" name="name" required minLength={2} maxLength={100} autoComplete="name" placeholder="e.g. Rahul Sharma" className={input} />
              </Field>

              <Field label="Mobile Number" htmlFor="mobile">
                <div className="flex">
                  <span className="grid place-items-center rounded-l-xl border border-r-0 border-zinc-200 bg-zinc-50 px-3 text-sm text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                    +91
                  </span>
                  <input
                    id="mobile"
                    name="mobile"
                    type="tel"
                    required
                    inputMode="numeric"
                    pattern="[6-9][0-9]{9}"
                    maxLength={10}
                    autoComplete="tel-national"
                    title="Enter a valid 10-digit Indian mobile number"
                    placeholder="9876543210"
                    className={`${input} rounded-l-none`}
                  />
                </div>
              </Field>

              <Field label="Email Address" htmlFor="email">
                <input id="email" name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@example.com" className={input} />
              </Field>

              <Field label="Approximate Investment Budget" htmlFor="budget">
                <select id="budget" name="budget" required defaultValue="" className={input}>
                  <option value="" disabled>Select a range</option>
                  {BUDGETS.map((b) => <option key={b} value={b.replaceAll("₹", "Rs ").replaceAll("–", "-")}>{b}</option>)}
                </select>
              </Field>

              <Honeypot />

              <FormError status={status} />

              <SubmitButton status={status}>Join Waitlist</SubmitButton>

              <p className="text-center text-sm text-zinc-400">
                By joining, you agree to be contacted about Algova as described in our{" "}
                <Link to="/privacy-policy/" className="underline hover:text-brand">Privacy Policy</Link>. Investments in the
                securities market are subject to market risks.
              </p>
            </form>
          )}
        </div>
      </Section>

      <Section title="Why Join Early?" subtitle="Benefits for our first members">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <Card title="Early access" icon={Zap}>Be among the first to use Algova when we open new spots.</Card>
          <Card title="Free coins" icon={Coins}>Waitlist members are first in line for our free joining coins.</Card>
          <Card title="Joining coupon" icon={Gift}>Get the joining coupon for our free introductory service period.</Card>
          <Card title="Guided onboarding" icon={Headset}>Our team helps you connect your broker and get set up.</Card>
        </div>
      </Section>

      <Section title="What Happens Next?" subtitle="From waitlist to your first trade">
        <Steps
          steps={[
            { title: "Join the waitlist", text: "Share your name, mobile number, email and approximate investment budget." },
            { title: "We reach out", text: "Our team contacts you when your spot opens and answers any questions." },
            { title: "Set up & connect", text: "Install the app, sign up, and securely connect your broker account." },
          ]}
        />
      </Section>
    </>
  );
}
