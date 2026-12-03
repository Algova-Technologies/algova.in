import Faq, { faqLd, type QA } from "../components/Faq";
import PageHero from "../components/PageHero";
import { CtaGlow, CtaStrip, CtaTiles } from "../components/WaitlistCta";
import Section from "../components/Section";
import SmartLink from "../components/SmartLink";
import { seo } from "../site";

const GROUPS: { group: string; items: QA[] }[] = [
  {
    group: "About Algova",
    items: [
      ["What is Algova?", "Algova is an automated algo trading platform. You connect your stock broker account and Algova's research-backed algorithms place and manage trades on your behalf."],
      ["Do I need trading knowledge or programming skills?", "No. Algova researches, selects and runs the strategies for you. You decide how much to invest and can follow every trade in the app."],
      ["Where are my funds held?", "Your funds stay in your own broker account at all times. Algova does not hold or receive your money."],
      ["Can I withdraw my money at any time?", "Yes. Because your money is in your own broker account, you can withdraw it through your broker whenever you choose, subject to normal settlement rules."],
      ["Are profits guaranteed?", "No. All market investments carry risk and no trading system can guarantee profits. Algova focuses on disciplined risk management to manage that risk."],
      ["Which devices are supported?", "The Algova app is available for Android smartphones."],
    ],
  },
  {
    group: "Pricing & Coins",
    items: [
      ["What are coins?", "Coins are how you pay for trades on Algova. The number of coins per trade depends on your account type and investment amount."],
      ["What does a User Account cost?", "Investments up to ₹10,000 trade at 0 coins per trade. For investments above ₹10,000, each trade costs 5 coins."],
      ["What does a Business Account cost?", "Business Accounts need a minimum investment of ₹10,000 and pay 10 coins per profitable trade. You only pay for profitable trades."],
      ["How do I get free coins?", "Join the waitlist. Waitlist members are first in line for our free joining coins and joining coupon."],
    ],
  },
  {
    group: "AlgoTrading FAQs",
    items: [
      ["What is algo trading?", "Algo trading is using computer programs to trade automatically based on predefined criteria."],
      ["How does algo trading work?", "It works by programming computers to follow a specific set of instructions for placing trades, aiming to achieve speed and efficiency."],
      ["Can anyone start algo trading?", "Yes. Building your own algorithms requires programming and market knowledge, but platforms like Algova let anyone use professionally built strategies without either."],
      ["Is algo trading expensive to start?", "Building your own setup can be, due to costs for technology, data and trading platforms. Algova removes those costs and lets you start with a small investment."],
      ["Do I need to be a programmer to do algo trading?", "Only if you build your own algorithms. With Algova, strategies are built and run for you, so no programming is needed."],
      ["Is algo trading only for big companies?", "No, individuals can also participate. Big companies often have more resources, and Algova aims to bring similar technology to individual investors."],
      ["Can algo trading guarantee profits?", "No, it cannot guarantee profits; there's always a risk in trading."],
      ["What's the difference between algo trading and manual trading?", "Algo trading uses computers to trade automatically, while manual trading involves human decision-making."],
      ["How fast is algo trading?", "It can execute orders in fractions of a second, much faster than manual trading."],
      ["Is algo trading legal?", "Yes, it's legal, but it must comply with financial regulations."],
    ],
  },
  {
    group: "Trading & Broker FAQs",
    items: [
      ["What is stock trading?", "Stock trading involves buying and selling shares of companies to make a profit."],
      ["What does a stock broker do?", "A stock broker acts as an intermediary, facilitating the buying and selling of stocks for clients."],
      ["What is an API in algo trading?", "An API allows algo trading systems to communicate directly with trading platforms for executing trades."],
      ["How do I choose a stock broker?", "Consider fees, trading platforms, customer service, and available investments when choosing a broker."],
      ["Can I trade stocks without a broker?", "In India, trading on stock exchanges requires a registered broker and a demat account."],
      ["What is the best time to trade stocks?", "Market openings and closings are typically the most volatile times, often considered the best for trading."],
      ["How much money do I need to start trading stocks?", "It varies by broker and strategy. With Algova's User Account, you can start with a small investment."],
      ["Are online stock brokers safe?", "Yes, if they are regulated by reputable financial authorities and have strong security measures."],
      ["Can algo trading be used by day traders?", "Yes, algo trading can be highly effective for day trading, executing rapid trades based on technical analysis."],
      ["What risks are involved in stock trading?", "Risks include losing money due to market volatility, lack of knowledge, or poor investment decisions."],
    ],
  },
  {
    group: "Security & Privacy",
    items: [
      ["Will Algova ask for my broker password or OTP?", "Never. Algova will never ask for your broker password, OTP, PIN or bank details."],
      ["How is my personal data used?", "We use your data to provide and improve our services and to contact you. Read our Privacy Policy for full details."],
      ["How do I report a security issue?", "Follow the responsible disclosure policy on our Contact page and report it privately using the contact form, with \"Security report\" as the topic."],
    ],
  },
];

export const meta = () => [...seo("/faqs"), faqLd(GROUPS.flatMap((g) => g.items))];

export default function Faqs() {
  return (
    <>
      <PageHero title="FAQ's" subtitle="Clear your doubts, let us help you with FAQ's." />
      <CtaStrip text="Skip the questions, join the waitlist." sub="Early members get free joining coins." />
      <Section title="F.A.Q" subtitle="Frequently Asked Questions">
        <nav aria-label="FAQ topics" className="mb-12 flex flex-wrap justify-center gap-3">
          {GROUPS.map((g) => (
            <a key={g.group} href={`#${slug(g.group)}`} className="rounded-full border border-zinc-200 px-3.5 py-1.5 text-sm text-zinc-600 transition hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-300 dark:hover:text-white">
              {g.group}
            </a>
          ))}
        </nav>
        <div className="grid gap-12 lg:grid-cols-2">
          {GROUPS.map((g) => (
            <div key={g.group} id={slug(g.group)} className="scroll-mt-28">
              <Faq title={g.group} items={g.items} />
            </div>
          ))}
        </div>
        <p className="mt-12 text-center text-zinc-500 dark:text-zinc-400">
          Still have questions? Send us a message through our{" "}
          <SmartLink to="/contact/" className="text-brand hover:underline">Contact page</SmartLink>.
        </p>
      </Section>

      <CtaGlow title="All clear? Reserve your spot" />
      <CtaTiles />
    </>
  );
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
