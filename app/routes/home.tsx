import { Atom, BadgeCheck, Brain, BriefcaseBusiness, ChartColumn, Check, Crosshair, Eye, FileText, FlaskConical, Gem, GraduationCap, HeartHandshake, Layers, ShieldCheck, ShieldHalf, Headset, LifeBuoy, Plug, Rocket, Send, Sparkles, Sprout, Target, Wallet, WandSparkles, Workflow, ChartNoAxesCombined, type LucideIcon } from "lucide-react";
import Button from "../components/Button";
import Faq, { faqLd, type QA } from "../components/Faq";
import Steps from "../components/Steps";
import SmartLink from "../components/SmartLink";
import Card from "../components/Card";
import FeatureBox from "../components/FeatureBox";
import { CtaGlow, CtaMarquee, CtaSpotlight, CtaStrip, CtaTiles } from "../components/WaitlistCta";
import Section from "../components/Section";
import { GET_STARTED_URL, seo } from "../site";

const HOME_FAQ: QA[] = [
  ["What is Algova?", "Algova is an automated algo trading platform. Once you connect your stock broker account, Algova's research-backed algorithms place and manage trades for you, with full reports on every trade."],
  ["Do I need stock market knowledge to use Algova?", "No. Strategy research, selection and execution are handled by Algova. You choose how much to invest in your own broker account, and you can follow every trade in the app."],
  ["Where is my money kept?", "Your funds stay in your own broker account. Algova connects to your broker to place trades on your behalf; it does not hold your money."],
  ["Are returns guaranteed?", "No. All stock market investments carry risk and no trading system can guarantee profits. Algova uses disciplined risk management to manage, not eliminate, that risk."],
  ["How do I get early access?", "Join the waitlist with your name, mobile number and approximate investment budget. We'll contact you as soon as your spot opens."],
];

export const meta = () => [...seo("/"), faqLd(HOME_FAQ)];

const WHY = [
  { icon: Atom, title: "Trust and Transparency Environment" },
  { icon: Workflow, title: "Fully Automated Platform" },
  { icon: Gem, title: "Award Winning Research Team" },
  { icon: Headset, title: "Dedicated RM Support" },
  { icon: Send, title: "Paperless Account Opening" },
  { icon: LifeBuoy, title: "Prompt Support" },
];

const ADVANTAGES = [
  "Consistency",
  "Backtesting and Optimization",
  "Time-saving",
  "Improved Order Placement",
  "Enhanced Market Monitoring",
  "Risk Control",
];

const PILLARS: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Brain, title: "Intense Research", text: "Algo trading strategies and decisions are supported by thorough and comprehensive research, ensuring a solid foundation for trading success." },
  { icon: Target, title: "Optimal Strategies", text: "Algo trading platforms provide access to carefully designed and fine-tuned trading strategies to maximize profitability and minimize risk." },
  { icon: ShieldCheck, title: "Risk Management", text: "We use a combination of risk management tools that give you a sense of security and confidence in investing with us, so we can protect your capital and maintain a sustainable trading strategy." },
  { icon: FlaskConical, title: "Backtesting", text: "Algova has one of the best built-in backtesting (shadow trading) tools: it evaluates trading strategies by simulating them on historical data, giving valuable insight into their potential performance." },
  { icon: Layers, title: "No Strategy Selection", text: "We handle the strategy selection for you - we have thoroughly researched, tested, and implemented the best strategies, which we continuously update for optimal performance." },
  { icon: Eye, title: "Complete Transparency", text: "We provide easy access to all relevant data, including trade history, strategy performance, account performance, and detailed daily, weekly and monthly reports in a user-friendly format." },
];

const SERVICES = [
  { icon: ChartColumn, title: "Best Trading Engine", text: "A powerful algo trading engine built on distributed architecture with multiple data providers around the world in Stocks. So you get the best possible automated trading experience." },
  { icon: WandSparkles, title: "Algo Trading Magic", text: "Algorithms that are designed to execute trades based on predefined criteria, such as price movements or market trends, without the need for human intervention." },
  { icon: ChartNoAxesCombined, title: "Rigorous Backtesting", text: "Rigorous backtesting is a critical process in finance where trading strategies are tested using historical data to determine their viability and effectiveness." },
];

const GLANCE: [LucideIcon, string][] = [
  [GraduationCap, "No trading knowledge needed"],
  [Wallet, "Start with a small investment"],
  [Workflow, "Fully automated trading"],
  [FileText, "Reports on every trade"],
];

const BARS = [40, 65, 50, 80, 60, 90, 72];

// Hero visual: an app-style preview built from Tailwind (no image request). Illustrative, shows no returns.
function HeroPreview() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div aria-hidden className="absolute -inset-6 -z-10 rounded-[2rem] bg-linear-to-br from-brand/25 via-indigo-400/10 to-emerald-400/20 blur-2xl" />
      <div className="rounded-3xl border border-zinc-200 bg-white/90 p-6 shadow-2xl shadow-brand/10 backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/90">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-zinc-900 dark:text-white">Your Algova</span>
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
            <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-75" /><span className="relative size-2 rounded-full bg-emerald-500" /></span>
            Strategy live
          </span>
        </div>
        <div className="mt-5 flex items-center gap-3 rounded-2xl bg-zinc-50 p-3 dark:bg-zinc-800/60">
          <span className="grid size-9 place-items-center rounded-xl bg-brand/10 text-brand dark:bg-indigo-500/15 dark:text-indigo-400"><Plug className="size-4" /></span>
          <span className="flex-1 text-sm text-zinc-700 dark:text-zinc-200">Broker account connected</span>
          <Check className="size-4 text-emerald-500" />
        </div>
        <p className="mt-5 mb-3 text-xs text-zinc-500">Automated trades this week</p>
        <div aria-hidden className="flex h-28 items-end gap-2">
          {BARS.map((h, i) => (
            <span key={i} className="flex-1 origin-bottom animate-bar rounded-t-md bg-linear-to-t from-brand to-indigo-400" style={{ height: `${h}%`, animationDelay: `${i * 0.2}s` }} />
          ))}
        </div>
        <div className="mt-5 grid grid-cols-3 gap-2 text-center text-xs font-medium">
          {["Connect", "Invest", "Relax"].map((t) => (
            <span key={t} className="rounded-xl border border-zinc-200 py-2 text-zinc-700 dark:border-zinc-700 dark:text-zinc-200">{t}</span>
          ))}
        </div>
      </div>
      <div className="absolute -bottom-5 -left-4 flex animate-float items-center gap-2 rounded-2xl border border-zinc-200 bg-white px-3 py-2 text-xs shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
        <FileText className="size-4 text-brand dark:text-indigo-400" /> <span className="text-zinc-700 dark:text-zinc-200">Daily report ready</span>
      </div>
      <div className="absolute -top-4 -right-3 flex animate-float items-center gap-2 rounded-2xl border border-zinc-200 bg-white px-3 py-2 text-xs shadow-lg [animation-delay:-3s] dark:border-zinc-800 dark:bg-zinc-900">
        <ShieldCheck className="size-4 text-emerald-500" /> <span className="text-zinc-700 dark:text-zinc-200">Funds stay with your broker</span>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <section className="hero-bg overflow-x-clip px-5 pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
          <div className="text-center lg:text-left">
            <h1 className="text-5xl font-semibold tracking-tight text-zinc-900 md:text-7xl dark:text-white">
              Connect. Invest. <span className="text-brand dark:text-indigo-400">Relax.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-pretty text-zinc-500 lg:mx-0 dark:text-zinc-400">
              Elevate your earnings effortlessly with Algova. Research-backed, automated algo trading for a steady part-time
              income, designed for everyone.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <Button to={GET_STARTED_URL}>Get Started</Button>
              <SmartLink to="/how-it-works/" className="rounded-full px-5 py-3 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900">
                How it works
              </SmartLink>
            </div>
            <p className="mt-8 text-xs text-zinc-500">
              <ShieldCheck className="mr-1.5 inline size-4 align-[-4px] text-emerald-500" />Your funds always stay in your own broker account.
            </p>
          </div>
          <HeroPreview />
        </div>
      </section>

      <Section id="about" title="What is Algova?" subtitle="Algova is a modern path to your financial freedom">
        <div className="grid items-center gap-8 md:grid-cols-[7fr_5fr]">
          <div className="space-y-4 text-lg leading-8 text-zinc-500 dark:text-zinc-400">
            <p>We at Algova are dedicated to helping you earn consistently and generate a substantial income using the stock exchange.</p>
            <p>Consider Algova an earning solution for your side income or even a daily livelihood. We work tirelessly to ensure that you get the opportunity to grow your wealth and enjoy a steady and reliable income.</p>
            <p>Achieve financial success with minimal investment and no stock trading knowledge.</p>
            <p>
              All the magical trading takes place using Algo Trading technology.{" "}
              <a href="#algo-trading" className="text-brand hover:underline">Read more</a>
            </p>
          </div>
          <ul className="grid gap-3 rounded-3xl bg-linear-to-br from-brand to-indigo-400 p-6 text-white shadow-xl shadow-brand/20">
            {GLANCE.map(([Icon, t]) => (
              <li key={t} className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 text-sm font-medium backdrop-blur transition hover:bg-white/20">
                <Icon className="size-5 shrink-0" /> {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          <Card title="Reliable Income Source">We will help you establish a reliable part-time income source, so you always have a reliable financial companion.</Card>
          <Card title="Made for Everyone">We serve each customer with the same care and love, from small individual investors to large corporate clients.</Card>
          <Card title="Transparent Operations">Transparent Operations ensure all trading activities and decisions are open and clear to our clients, fostering trust at the highest level of integrity and accountability.</Card>
        </div>
      </Section>

      <CtaGlow />

      <Section id="how-it-works" title="How it Works" subtitle="Start in three simple steps">
        <Steps
          steps={[
            { title: "Connect", text: "Download the Algova app, sign up, and securely link your existing stock broker account." },
            { title: "Invest", text: "Add the amount you want to invest to your broker account. Your funds always stay with your broker." },
            { title: "Relax", text: "Algova's algorithms trade for you while you track every trade, report and result in the app." },
          ]}
        />
        <p className="mt-8 text-center">
          <SmartLink to="/how-it-works/" className="text-sm font-medium text-zinc-900 hover:underline dark:text-white">See the full process →</SmartLink>
        </p>
      </Section>

      <CtaStrip />

      <Section id="why-trust" title="Why Trust Algova?" subtitle="People trust Algova, find out why you should too!">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map((w) => <FeatureBox key={w.title} {...w} />)}
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <Card icon={HeartHandshake} title="Empowering Your Financial Journey with Algova">
              Embark on a transformative financial journey with Algova, where your trust is rewarded with remarkable wealth growth opportunities. Our commitment to advanced Algo Trading technology sets us apart, enabling you to harness the power of the stock exchange for consistent earnings. Whether you're looking for a side income or a primary livelihood, Algova is designed for novices and seasoned investors alike.
            </Card>
            <Card icon={BadgeCheck} title="A Reliable Partner for Steady Income">
              At Algova, we understand the value of trust and reliability in financial investments. Our dedicated team works tirelessly to ensure that our Algo Trading strategies are finely tuned to the dynamic nature of the stock market, offering you a steady and reliable source of income. Our technology-driven approach minimizes risks and maximizes returns, allowing you to enjoy a worry-free investment experience.
            </Card>
            <Card icon={Sparkles} title="Innovative Technology, Minimal Effort">
              Choosing Algova means choosing innovation and ease. Our cutting-edge Algo Trading technology does the heavy lifting for you, analyzing market trends and executing trades at optimal times to ensure the best possible outcomes. This magical trading process requires no effort on your part, making it the perfect solution for those without stock trading knowledge or the time for market analysis.
            </Card>
        </div>
      </Section>

      <CtaTiles />

      <Section id="algo-trading" title="Algo Trading" subtitle="What is Algo Trading and its Benefits">
        <div className="mx-auto mb-10 max-w-4xl space-y-4 text-left text-base leading-7 text-zinc-500 sm:text-center sm:text-lg sm:leading-8 dark:text-zinc-400">
          <p>Algo Trading, or Algorithmic Trading, revolutionizes investment strategies by using sophisticated algorithms to execute trades at unparalleled speed and efficiency.</p>
          <p>This technology-driven approach minimizes human error and maximizes profit potential, making it an ideal solution for investors seeking to leverage market trends without the need for constant monitoring. Embrace the future of trading with Algo Trading, where precision, speed, and strategic automation unlock new realms of financial opportunity.</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          <Card title="Efficient and Fast" icon={Rocket}>Algo trading enables efficient and fast execution of trades, taking advantage of market opportunities and minimizing the impact of human emotions or delays.</Card>
          <Card title="Increased Accuracy" icon={Crosshair}>Algo trading eliminates the potential for human errors in manual trading, ensuring precise and accurate trade execution based on predefined algorithms.</Card>
          <Card title="Diversification and Risk Management" icon={ShieldHalf}>Algo trading allows for diversification across multiple strategies, markets, and instruments, reducing risk and enhancing overall portfolio performance.</Card>
        </div>
      </Section>

      <Section id="advantages" title="Taking Advantage of Algo Trading" subtitle="Algova is built around algo trading technology">
        <p className="mx-auto mb-10 max-w-4xl text-left text-zinc-500 sm:text-center dark:text-zinc-400">
          Algo Trading offers the definitive edge in financial markets, combining high-speed trade execution with advanced analytics to reduce risks and enhance profitability. Experience the advantages of precision, efficiency, and automated strategy optimization that transform investment outcomes.
        </p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ADVANTAGES.map((t) => <FeatureBox key={t} icon={Check} title={t} />)}
        </div>
      </Section>

      <CtaMarquee />

      <Section id="pillars" title="Why Trust Algova" subtitle="Algova is here for you and for everyone around you">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map(({ icon, title, text }) => <Card key={title} icon={icon} title={title}>{text}</Card>)}
        </div>
      </Section>

      <Section id="services" title="Services" subtitle="The effortless magical world of Algova">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ icon, title, text }) => (
            <Card key={title} title={title} icon={icon}>{text}</Card>
          ))}
        </div>
      </Section>

      <CtaSpotlight />

      <Section id="pricing" title="Pricing" subtitle="Algova is here for you and everyone around you">
        <div className="grid gap-6 md:grid-cols-2">
          <Card title="User Account" icon={Sprout}>
            <PriceList
              color="text-brand dark:text-indigo-400"
              items={[
                <>Free Investment <span className="text-zinc-400">(up to ₹10,000)</span></>,
                null,
                "Daily, Weekly, Monthly Reports",
                "Details about current strategy",
                "Chat Support",
              ]}
              rates={["0 Coins = 1 Trade (investment below ₹10,000)", "5 Coins = 1 Trade (investment above ₹10,000)"]}
            />
          </Card>
          <Card title="Business Account" icon={BriefcaseBusiness} className="border-brand/40 ring-4 ring-brand/5 dark:border-indigo-500/40">
            <PriceList
              color="text-brand dark:text-indigo-400"
              items={[
                "Minimum investment ₹10,000",
                null,
                "Only pay for profitable trades",
                "Daily, Weekly, Monthly Reports",
                "Receive reports on email",
                "Details about current strategy",
                "Live Chat Support",
              ]}
              rates={["10 Coins = 1 Profitable Trade"]}
            />
          </Card>
        </div>
      </Section>

      <CtaStrip text="Pick your plan when your spot opens." sub="User and Business accounts are both available to waitlist members." />

      <Section id="faq" title="FAQ" subtitle="Quick answers before you start">
        <div className="mx-auto max-w-3xl">
          <Faq items={HOME_FAQ} />
          <p className="mt-8 text-center">
            <SmartLink to="/faqs/" className="text-sm font-medium text-zinc-900 hover:underline dark:text-white">Read all FAQs →</SmartLink>
          </p>
        </div>
      </Section>
    </>
  );
}

// `null` in items marks where the coin rates go.
function PriceList({ items, rates, color }: { items: (React.ReactNode | null)[]; rates: string[]; color: string }) {
  return (
    <ul className="mt-4 space-y-2.5 text-sm">
      {items.map((it, i) =>
        it === null ? (
          <li key={i} className="rounded-xl bg-zinc-50 px-3 py-2.5 font-medium text-zinc-700 dark:bg-zinc-800/60 dark:text-zinc-200">
            {rates.map((r) => <p key={r}>{r}</p>)}
          </li>
        ) : (
          <li key={i} className="flex items-center gap-2">
            <Check className={`size-4 shrink-0 ${color}`} /> <span>{it}</span>
          </li>
        ),
      )}
    </ul>
  );
}
