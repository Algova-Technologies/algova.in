import Card from "../components/Card";
import Faq, { faqLd, type QA } from "../components/Faq";
import Steps from "../components/Steps";
import CheckList from "../components/CheckList";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import { seo } from "../site";

const FAQ: QA[] = [
  ["Which device do I need?", "The Algova app is available for Android smartphones. You'll also need an active demat and trading account with a supported stock broker."],
  ["Does Algova hold my money?", "No. You invest by adding funds to your own broker account. Algova only places trades through your broker; your money never moves to Algova."],
  ["Can I stop trading at any time?", "Yes. You stay in control of your broker account and can pause Algova or withdraw funds through your broker whenever you choose, subject to your broker's settlement rules."],
  ["How will I know what Algova is doing?", "Every trade appears in the app, along with the active strategy and your performance. You also get daily, weekly and monthly reports."],
];

export const meta = () => [...seo("/how-it-works"), faqLd(FAQ)];

const STEPS = [
  {
    title: "Connect",
    items: [
      { text: <><b>Download</b> the Algova Android app.</> },
      { text: <><b>Sign up</b> and create an account to start your journey.</> },
      { text: <><b>Connect</b> your stock exchange broker to Algova by filling in the details.</> },
    ],
  },
  {
    title: "Invest",
    items: [
      { text: "After signing up, fill in your broker details." },
      { text: "Invest a certain amount in your broker account." },
      { text: "Once invested, it will start reflecting in the Algova app." },
    ],
  },
  {
    title: "Relax",
    items: [
      { text: "Algova will take care of all your trades, with the right algorithms and deep analysis." },
      { text: "Enjoy 3 months of completely free service from Algova with the joining coupon." },
      { text: "View trades, performance and more. Enjoy effortless trading and stay relaxed." },
    ],
  },
];

export default function HowItWorks() {
  return (
    <>
      <PageHero title="How Algova Works?" subtitle="Your hunt for buy/sell recommendations ends here." />
      <Section title="How it Works?" subtitle="Let's understand in detail how Algova works.">
        <div className="grid gap-6 lg:grid-cols-3">
          {STEPS.map((s, i) => (
            <Card key={s.title} title={`${i + 1}. ${s.title}`} className="text-left">
              <CheckList items={s.items} />
            </Card>
          ))}
        </div>
      </Section>
      <Section title="Behind the Scenes" subtitle="What happens every trading day">
        <Steps
          steps={[
            { title: "Market data", text: "Live prices and market data are streamed from multiple data providers into Algova's trading engine." },
            { title: "Signal generation", text: "Research-backed algorithms scan the data for opportunities that match predefined, backtested rules." },
            { title: "Risk checks", text: "Every potential trade passes position-size and risk-limit checks before an order is allowed." },
            { title: "Execution & reporting", text: "Orders are placed through your broker's API in fractions of a second and recorded in your reports." },
          ]}
        />
      </Section>

      <Section title="What You Need" subtitle="Everything required to get started">
        <div className="mx-auto max-w-3xl">
          <CheckList
            items={[
              { title: "An Android smartphone", text: "To install the Algova app and follow your trades." },
              { title: "A demat and trading account", text: "With a supported stock broker, with KYC completed." },
              { title: "Investment capital", text: "Added to your own broker account; you decide how much." },
              { title: "A few minutes to set up", text: "Sign up, connect your broker, and Algova takes it from there." },
            ]}
          />
        </div>
      </Section>

      <Section title="Our Work Ethics" subtitle="At Algova, work ethics are our utmost priority.">
        <div className="grid gap-6 lg:grid-cols-3">
          <Card title="Our Research Philosophy">
            <dl className="space-y-3">
              <div><dt className="font-semibold text-zinc-700 dark:text-zinc-200">Fundamentals</dt><dd>Deep study of the company profile.</dd></div>
              <div><dt className="font-semibold text-zinc-700 dark:text-zinc-200">Technical Charts</dt><dd>Analysis to find the right time to buy and sell a particular stock.</dd></div>
              <div><dt className="font-semibold text-zinc-700 dark:text-zinc-200">Team</dt><dd>A team that values your profitability over everything else.</dd></div>
            </dl>
          </Card>
          <Card title="High Performance Research">
            <p className="mb-3">Obtaining research that is of exceptional quality and delivers outstanding results in terms of its performance and effectiveness.</p>
            <p>It emphasizes the importance of acquiring studies or investigations that yield superior outcomes and meet rigorous standards.</p>
          </Card>
          <Card title="Utmost Transparency">
            <p className="mb-3">We believe that maintaining transparent numbers will foster trust and confidence in our organization.</p>
            <p>Given the volatile nature of the stock market, we are committed to keeping our customers informed about all market fluctuations.</p>
          </Card>
        </div>
      </Section>

      <Section title="FAQ" subtitle="Questions about getting started">
        <div className="mx-auto max-w-3xl"><Faq items={FAQ} /></div>
      </Section>
    </>
  );
}
