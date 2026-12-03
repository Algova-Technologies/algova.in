import { BadgeCheck, CircleX, Cpu, Eye, Heart, Rocket, Scale, Users } from "lucide-react";
import Faq, { faqLd, type QA } from "../components/Faq";
import Card from "../components/Card";
import CheckList from "../components/CheckList";
import IconBox from "../components/IconBox";
import PageHero from "../components/PageHero";
import { CtaGlow, CtaSpotlight, CtaStrip, CtaTiles } from "../components/WaitlistCta";
import Section from "../components/Section";
import { seo } from "../site";

const FAQ: QA[] = [
  ["Is Algova a broker?", "No. Algova is an algo trading platform that connects to your existing stock broker account. Your trades are placed through your broker and your funds stay in your broker account."],
  ["Who builds Algova's trading strategies?", "Algova's research team researches, backtests and shadow-trades every strategy before it goes live, and keeps refining strategies as market conditions change."],
  ["Can I see what Algova is doing with my account?", "Yes. Every trade, the strategy in use and your account performance are visible in the app, with daily, weekly and monthly reports."],
];

export const meta = () => [...seo("/about"), faqLd(FAQ)];

const IS = [
  "An automated platform that trades on your behalf using research-backed algorithms",
  "Connected to your own broker account, where your funds always remain",
  "Transparent: every trade and report is visible to you",
  "Built for people who want market exposure without watching charts all day",
];
const IS_NOT = [
  "A get-rich-quick scheme or a promise of guaranteed returns",
  "A broker or a place where you deposit money with us",
  "A tips or recommendations service you have to act on manually",
  "Free of risk: markets move, and losses are possible",
];

const MISSION = [
  { title: "Unlock Part Time Income:", text: "Make additional income streams accessible to everyone." },
  { title: "Leverage Technology:", text: "Utilize cutting-edge technology and complex algorithms for financial growth." },
  { title: "Hassle-Free Earnings:", text: "Offer a seamless, effort-free way to earn extra money." },
  { title: "Responsible Risk Management:", text: "Apply disciplined strategies and safeguards designed to manage market risk and protect your capital." },
  { title: "Trust First:", text: "Build a foundation of trust with all our clients, prioritizing their financial security." },
  { title: "Precision in Every Penny:", text: "Treat every single cent of our clients with the utmost importance and accuracy." },
  { title: "Accessibility for All:", text: "Democratize the benefits of technological advancements in finance for individuals and businesses alike." },
  { title: "Sustainable Growth:", text: "Support sustainable financial growth for our clients through innovative solutions." },
  { title: "Empower Through Earnings:", text: "Empower individuals and businesses by providing them with additional sources of income." },
  { title: "Innovate Continuously:", text: "Stay at the forefront of financial technology innovation to offer the best solutions." },
];

const VISION = [
  { title: "Integrate AI Advancements:", text: "Harness the latest AI technologies to optimize investment strategies and personalize user experiences." },
  { title: "Expand Global Reach:", text: "Make Algova's services accessible to diverse populations worldwide, breaking down financial barriers." },
  { title: "Innovate Financial Models:", text: "Continuously develop revolutionary financial models that redefine earning potential for our users." },
  { title: "Strengthen Community Engagement:", text: "Foster a strong, supportive community where users can share experiences, insights, and success stories." },
  { title: "Enhance User Experience:", text: "Focus on simplifying the user interface and experience, making financial growth effortless and intuitive." },
  { title: "Commit to Sustainability:", text: "Embed environmental and social governance (ESG) principles into our investment strategies, promoting sustainable growth." },
  { title: "Broaden Educational Resources:", text: "Provide comprehensive educational materials to empower users with financial literacy and investment skills." },
  { title: "Secure Financial Futures:", text: "Aim to secure the financial futures of our users, providing stability and peace of mind in an unpredictable world." },
  { title: "Cultivate Technological Partnerships:", text: "Collaborate with tech firms to integrate new tools and platforms that enhance our services and offerings." },
  { title: "Lead in Financial Innovation:", text: "Be at the forefront of financial technology, setting benchmarks for innovation, trust, and success in the industry." },
];


const POINTS = [
  { title: "Intense Research", text: "Algo trading strategies and decisions are supported by thorough and comprehensive research, ensuring a solid foundation for trading success." },
  { title: "Optimal Strategies", text: "Algo trading platforms provide access to carefully designed and fine-tuned trading strategies to maximize profitability and minimize risk." },
  { title: "Risk Management", text: "We use a combination of risk management tools that give you a sense of security and confidence in investing with us, so we can protect your capital and maintain a sustainable trading strategy." },
  { title: "Backtesting", text: "Algova has one of the best built-in backtesting (shadow trading) tools: it evaluates trading strategies by simulating them on historical data, giving valuable insight into their potential performance." },
  { title: "No Strategy Selection", text: "We handle the strategy selection for you - we have thoroughly researched, tested, and implemented the best strategies, which we continuously update for optimal performance." },
  { title: "Complete Transparency", text: "We provide easy access to all relevant data, including trade history, strategy performance, account performance, and detailed daily, weekly and monthly reports in a user-friendly format." },
];

export default function About() {
  return (
    <>
      <PageHero title="About Algova" subtitle="We empower people to earn financial freedom hassle-free" />

      <Section title="Who We Are" subtitle="Making algo trading accessible to everyone">
        <div className="mx-auto max-w-4xl space-y-4 text-left text-base leading-7 text-zinc-500 sm:text-center sm:text-lg sm:leading-8 dark:text-zinc-400">
          <p>
            Algova is a product of <b className="text-zinc-700 dark:text-zinc-200">Algova Investments Ltd.</b>, built in India
            with a simple belief: the speed, precision and discipline of algorithmic trading should not be limited to large
            institutions.
          </p>
          <p>
            For most people, trading the stock market means hours of research, watching charts during working hours, and
            decisions driven by fear or excitement. Algo trading removes those barriers, but it has traditionally required
            programming skills, expensive infrastructure and deep market expertise.
          </p>
          <p>
            Algova brings these together in a single, easy-to-use app. Our team researches, tests and runs the strategies; you
            connect your broker account, decide how much to invest, and follow every trade with complete transparency.
          </p>
        </div>
      </Section>

      <CtaStrip text="Be part of Algova from day one." sub="Join the waitlist for early access and free joining coins." />

      <Section title="What We Believe" subtitle="The ideas that shape Algova">
        <div className="grid gap-6 md:grid-cols-3">
          <Card title="Technology for everyone" icon={Cpu}>
            Institutional-grade trading technology should be available to individual investors, not just to big firms.
          </Card>
          <Card title="Honesty about risk" icon={Scale}>
            Markets carry risk. We manage it with discipline and tell you about it plainly, without overpromising.
          </Card>
          <Card title="Trust through transparency" icon={Eye}>
            Every trade, strategy and result is visible to you. Trust is earned by showing, not telling.
          </Card>
        </div>
      </Section>

      <Section title="Why Trust Algova" subtitle="Algova is here for you and for everyone around you">
        <div className="grid gap-8 md:grid-cols-2">
          {POINTS.map((p) => <IconBox key={p.title} icon={Heart} title={p.title}>{p.text}</IconBox>)}
        </div>
      </Section>

      <CtaTiles title="Ready to start? Here's what early members get" />

      <Section title="How We Work" subtitle="Research, discipline and care at every step">
        <div className="grid items-start gap-10 md:grid-cols-2">
          <CheckList
            items={[
              { title: "Research first:", text: "Strategies combine fundamental study of companies with technical analysis of price movements." },
              { title: "Test before trading:", text: "Every strategy is backtested on historical data and shadow-traded before it goes live." },
              { title: "Control risk:", text: "Position sizing and risk limits are built into every strategy, not added as an afterthought." },
              { title: "Keep improving:", text: "Strategies are monitored and refined as market conditions change." },
            ]}
          />
          <div className="space-y-8">
            <IconBox icon={Users} title="Made for everyone">
              We serve each customer with the same care, from individual investors starting small to larger clients.
            </IconBox>
            <IconBox icon={Rocket} title="Where we're headed">
              We're working towards smarter AI-assisted strategies, wider reach and richer educational resources.{" "}
              <a href="#mission" className="text-brand hover:underline">Read our mission & vision</a>.
            </IconBox>
          </div>
        </div>
      </Section>

      <Section title="Clear Expectations" subtitle="What Algova is, and what it isn't">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-zinc-200 p-8 dark:border-zinc-800">
            <h3 className="mb-5 text-base font-semibold text-zinc-900 dark:text-white">Algova is</h3>
            <ul className="space-y-3">
              {IS.map((t) => (
                <li key={t} className="flex gap-2"><BadgeCheck className="mt-1 size-5 shrink-0 text-emerald-500" />{t}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-zinc-200 p-8 dark:border-zinc-800">
            <h3 className="mb-5 text-base font-semibold text-zinc-900 dark:text-white">Algova is not</h3>
            <ul className="space-y-3">
              {IS_NOT.map((t) => (
                <li key={t} className="flex gap-2"><CircleX className="mt-1 size-5 shrink-0 text-red-500" />{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <CtaGlow title="Like what you see?" text="Reserve your spot on the waitlist and we'll reach out when it opens." />

      <Section id="mission" title="Our Mission & Vision" subtitle="Insights of our DNA">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h3 className="mb-6 text-base font-semibold text-zinc-900 dark:text-white">Our Mission</h3>
            <CheckList items={MISSION} />
          </div>
          <div>
            <h3 className="mb-6 text-base font-semibold text-zinc-900 dark:text-white">Our Vision</h3>
            <CheckList items={VISION} />
          </div>
        </div>
      </Section>

      <CtaSpotlight />

      <Section title="FAQ" subtitle="Common questions about Algova">
        <div className="mx-auto max-w-3xl"><Faq items={FAQ} /></div>
      </Section>
    </>
  );
}
