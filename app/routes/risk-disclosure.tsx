import Link from "../components/SmartLink"; // keeps the visitor's language
import Legal, { type Clause } from "../components/Legal";
import { seo } from "../site";

export const meta = ({ location }: { location: { pathname: string } }) => seo(location.pathname);

const clauses: Clause[] = [
  {
    title: "Purpose and Scope of this Disclosure",
    body: (
      <>
        <p>
          This Risk Disclosure Document ("Disclosure") is issued by Algova Investments Ltd. ("Algova", "we", "us" or "our") to
          inform users ("you" or "your") of the principal risks associated with investing in the securities market and with the
          use of automated, algorithm-based trading services offered through the Algova website at algova.in and the Algova
          mobile application (together, the "Platform").
        </p>
        <p>
          This Disclosure is intended to assist you in making an informed decision. It does not purport to disclose every risk
          or every material aspect of trading in securities, and it should be read together with our{" "}
          <Link to="/terms-and-conditions/">Terms and Conditions</Link>, <Link to="/privacy-policy/">Privacy Policy</Link> and{" "}
          <Link to="/disclaimer/">Disclaimer</Link>, as well as the risk disclosure documents, rules and regulations prescribed
          by your stock broker, the stock exchanges and the Securities and Exchange Board of India ("SEBI").
        </p>
        <p>
          In light of the risks described below, you should undertake transactions only if you understand the nature of the
          relationship into which you are entering and the extent of your exposure to risk.
        </p>
      </>
    ),
  },
  {
    title: "Acknowledgement of Market Risk",
    body: (
      <>
        <p>
          <strong>Investments in the securities market are subject to market risks. Read all related documents carefully before investing.</strong>
        </p>
        <p>
          Trading in equity shares and other securities involves a substantial degree of risk and may not be suitable for every
          investor. The value of securities can fall as well as rise, sometimes rapidly and by significant amounts, and you may
          receive back less than the amount you invested. In certain circumstances, you may lose the entire amount deployed in
          trading.
        </p>
        <p>
          By using the Platform, you acknowledge that you have read, understood and accepted the risks set out in this
          Disclosure, and that all investment and trading decisions executed through your account are made at your sole risk.
        </p>
      </>
    ),
  },
  {
    title: "No Assurance or Guarantee of Returns",
    body: (
      <>
        <p>
          Algova does not promise, assure or guarantee any profit, income, fixed return or rate of return, nor does it guarantee
          the preservation of capital. No representation is made that any account will, or is likely to, achieve profits or
          losses similar to those discussed on the Platform.
        </p>
        <p>
          Descriptive words used in our communications, such as "steady", "reliable", "consistent" or "effortless", describe our
          objectives, design philosophy and approach. They are not, and must not be construed as, a commitment to or forecast of
          any particular outcome.
        </p>
        <h3>Past and simulated performance</h3>
        <p>
          Past performance, whether actual, backtested or achieved through shadow (simulated) trading, is not indicative of, and
          does not guarantee, future results. Simulated results have inherent limitations: they are prepared with the benefit of
          hindsight, may not reflect the impact of real market conditions such as liquidity constraints, slippage and execution
          delays, and may not account for all costs.
        </p>
      </>
    ),
  },
  {
    title: "Nature of Algorithmic Trading",
    body: (
      <>
        <p>
          Algorithmic trading uses computer programs to generate and execute orders automatically in accordance with predefined
          rules and parameters. While automation can improve speed and consistency and reduce the influence of emotion on
          decision-making, it introduces distinct categories of risk that you should understand before participating.
        </p>
        <ul>
          <li>Orders may be generated and executed rapidly and in quantities that would be difficult to monitor manually.</li>
          <li>Algorithms act on the rules they are given and cannot exercise human judgement in unforeseen circumstances.</li>
          <li>Errors in logic, data or configuration may be replicated across many orders before they are detected.</li>
          <li>Strategies may interact with market conditions, or with other market participants, in ways that were not anticipated.</li>
        </ul>
        <p>
          Algorithmic trading activity in India is subject to the regulatory framework prescribed by SEBI and the stock
          exchanges, which may evolve over time. Such changes may affect the availability, design or performance of strategies
          offered through the Platform.
        </p>
      </>
    ),
  },
  {
    title: "Market and Price Risk",
    body: (
      <>
        <p>
          Securities prices are influenced by a wide range of factors that are beyond the control of Algova, including but not
          limited to:
        </p>
        <ul>
          <li>Company-specific developments such as earnings, management changes, corporate actions and disclosures;</li>
          <li>Macroeconomic indicators, inflation, interest rates, currency movements and fiscal or monetary policy;</li>
          <li>Political events, geopolitical tensions, natural disasters, pandemics and other unforeseen events;</li>
          <li>Global market movements and changes in investor sentiment; and</li>
          <li>Sector-wide or market-wide trends, rumours and news flow.</li>
        </ul>
        <h3>Volatility and price gaps</h3>
        <p>
          Prices may move sharply within very short periods. A security may open at a price significantly different from its
          previous closing price ("gap"), and stop-loss or exit instructions may consequently be executed at prices materially
          worse than intended, or may not be executed at all.
        </p>
        <h3>Circuit filters and trading halts</h3>
        <p>
          Exchanges may impose price bands, circuit filters or trading halts on individual securities or the market as a whole.
          During such periods it may be impossible to enter or exit positions, and losses may increase as a result.
        </p>
      </>
    ),
  },
  {
    title: "Strategy and Model Risk",
    body: (
      <>
        <p>
          The strategies deployed on the Platform are developed using research, statistical analysis and historical data. Any
          model is a simplification of reality and is subject to the following limitations:
        </p>
        <ul>
          <li>
            <strong>Overfitting:</strong> a strategy may appear effective on historical data because it has been tuned to past
            patterns that do not recur.
          </li>
          <li>
            <strong>Regime change:</strong> market behaviour can change structurally, rendering previously effective strategies
            less effective or ineffective.
          </li>
          <li>
            <strong>Assumptions:</strong> backtests rely on assumptions regarding transaction costs, slippage, liquidity and order
            fills that may differ from actual trading conditions.
          </li>
          <li>
            <strong>Concentration:</strong> a strategy may, at times, hold concentrated positions in a limited number of
            securities or sectors, increasing exposure to adverse movements.
          </li>
        </ul>
        <p>
          Algova may modify, suspend, replace or discontinue any strategy at its discretion, including in response to changing
          market conditions or regulatory requirements. Such actions may affect the performance of your account.
        </p>
      </>
    ),
  },
  {
    title: "Technology, System and Execution Risk",
    body: (
      <>
        <p>
          The Platform depends on the continuous and correct functioning of hardware, software, networks and third-party
          services. Notwithstanding the safeguards we employ, the following risks cannot be eliminated:
        </p>
        <ul>
          <li>Failure, interruption or degradation of internet connectivity, mobile networks, servers or cloud infrastructure;</li>
          <li>Downtime, latency, rejection of orders or errors in the systems or application programming interfaces (APIs) of your stock broker or the stock exchanges;</li>
          <li>Delayed, inaccurate, incomplete or interrupted market data feeds;</li>
          <li>Software defects, bugs or unexpected behaviour in the Platform or in third-party components;</li>
          <li>Device-related issues, including incompatibility, malfunction, loss or theft of your mobile device; and</li>
          <li>Cyber-security incidents, including unauthorised access, malware or denial-of-service attacks.</li>
        </ul>
        <h3>Order execution</h3>
        <p>
          Orders may be executed at prices different from those displayed or anticipated ("slippage"), may be partially
          executed, or may not be executed. Market orders in particular may be filled at unfavourable prices in fast-moving or
          illiquid markets. Orders for all users of a Strategy are placed in sequence, so users trading the same signal may
          receive different fill prices and, as a result, different profits or losses. Algova shall not be responsible for losses arising from system failures, delays or execution
          outcomes that are beyond its reasonable control.
        </p>
      </>
    ),
  },
  {
    title: "Liquidity Risk",
    body: (
      <>
        <p>
          Liquidity refers to the ability to buy or sell a security promptly at a price close to its prevailing market price.
          Certain securities may experience low trading volumes or wide bid-ask spreads, particularly during periods of market
          stress or outside peak trading hours.
        </p>
        <p>
          In such conditions it may be difficult or impossible to execute orders at desired prices or in desired quantities, and
          positions may need to be closed at a loss or held longer than intended.
        </p>
      </>
    ),
  },
  {
    title: "Leverage and Derivatives Risk",
    body: (
      <>
        <p>
          Where trading involves margin, intraday leverage or derivative instruments such as futures and options, the degree of
          risk is significantly higher. A relatively small market movement can have a proportionately larger impact on the funds
          deployed, which may work against you as well as for you.
        </p>
        <p>
          You may be required to provide additional margin at short notice. Failure to do so may result in the liquidation of
          positions by your broker at a loss, and you will remain liable for any resulting deficit. You should engage in leveraged
          or derivative trading only if you fully understand these instruments and can sustain the potential losses.
        </p>
      </>
    ),
  },
  {
    title: "Broker, Counterparty and Third-Party Risk",
    body: (
      <>
        <p>
          Your funds and securities are held with your stock broker and depository participant, and not with Algova. Algova
          does not accept, hold or manage client funds or securities. Orders generated through the Platform are transmitted to,
          and executed through, your broker.
        </p>
        <p>Accordingly, you remain exposed to risks associated with your broker and other third parties, including:</p>
        <ul>
          <li>Operational failures, outages or errors in the broker's systems;</li>
          <li>Changes in the broker's terms, charges, margin requirements or supported features;</li>
          <li>Regulatory action against, or financial difficulty or insolvency of, the broker; and</li>
          <li>Failures of data vendors, cloud providers and other service providers.</li>
        </ul>
        <p>
          Algova is not responsible for the acts, omissions or solvency of any broker, exchange, depository or third-party service
          provider. Any dispute relating to the custody of funds or securities, or the execution of trades by a broker, must be
          addressed with the relevant broker in accordance with applicable grievance redressal mechanisms.
        </p>
      </>
    ),
  },
  {
    title: "Costs, Charges and Taxation",
    body: (
      <>
        <p>
          Every transaction may attract brokerage, Securities Transaction Tax (STT), exchange transaction charges, SEBI turnover
          fees, stamp duty, Goods and Services Tax (GST), depository charges and other levies, in addition to any fees payable for
          the use of the Platform (including coins). These costs reduce net returns and may, particularly for frequent or
          small-value trades, outweigh any gains.
        </p>
        <p>
          Gains arising from trading may be subject to income tax. Tax treatment depends on your individual circumstances and is
          subject to change. You are solely responsible for determining and discharging your tax obligations and are encouraged
          to consult a qualified tax professional.
        </p>
      </>
    ),
  },
  {
    title: "Regulatory and Legal Risk",
    body: (
      <>
        <p>
          The securities market in India is regulated by SEBI and the stock exchanges. Laws, regulations, circulars, exchange
          rules and tax provisions, including those specifically governing algorithmic trading, may be introduced, amended or
          interpreted differently from time to time.
        </p>
        <p>
          Such changes may restrict, alter or render unavailable certain strategies, products or features, may impose additional
          compliance requirements on you or your broker, and may adversely affect the value of your investments or the returns you
          achieve.
        </p>
      </>
    ),
  },
  {
    title: "Operational and Security Risk",
    body: (
      <>
        <p>
          The security of your account depends in part on the measures you take. Risks include unauthorised access arising from
          compromised credentials, devices or SIM cards (including SIM-swap fraud), phishing attempts by persons impersonating Algova, and social
          engineering.
        </p>
        <ul>
          <li>Algova will never ask for your broker password, transaction PIN, one-time password (OTP) or bank details.</li>
          <li>Algova will never ask you to transfer money to any personal or third-party account.</li>
          <li>Any person promising guaranteed or assured returns in Algova's name should be treated as unauthorised.</li>
        </ul>
        <p>
          Please report any suspicious communication through our <Link to="/contact/">Contact page</Link>.
        </p>
      </>
    ),
  },
  {
    title: "Suitability and Personal Circumstances",
    body: (
      <>
        <p>
          Algorithmic trading is not suitable for every investor. Before using the Platform, you should carefully consider your
          investment objectives, financial situation, investment horizon, level of experience and tolerance for risk.
        </p>
        <ul>
          <li>Invest only surplus funds that you can afford to lose without affecting your standard of living or financial obligations.</li>
          <li>Do not invest borrowed money, emergency savings or funds earmarked for essential expenses.</li>
          <li>Consider diversifying your investments rather than relying on a single strategy or platform.</li>
        </ul>
        <p>
          Algova does not assess the suitability of any strategy for your individual circumstances. If you are uncertain, you
          should seek independent advice from a SEBI-registered investment adviser before investing.
        </p>
      </>
    ),
  },
  {
    title: "Information Is Not Investment Advice",
    body: (
      <>
        <p>
          Content published on the Platform, including articles, frequently asked questions, illustrations, performance figures
          and communications from our team, is provided for general information and educational purposes only. It does not
          constitute investment, financial, legal, accounting or tax advice, nor a recommendation or solicitation to buy, sell or
          hold any security.
        </p>
      </>
    ),
  },
  {
    title: "Your Responsibilities",
    body: (
      <>
        <p>In using the Platform, you agree that you shall:</p>
        <ol>
          <li>Maintain a valid trading and demat account in your own name, with KYC duly completed;</li>
          <li>Keep your login credentials, OTPs, devices and registered mobile number secure and confidential;</li>
          <li>Ensure that sufficient funds or margin are available in your broker account as required;</li>
          <li>Review your trades, contract notes, statements and Platform reports regularly;</li>
          <li>Promptly notify Algova and your broker of any unauthorised activity or discrepancy; and</li>
          <li>Comply with all applicable laws, regulations and the terms of your broker.</li>
        </ol>
      </>
    ),
  },
  {
    title: "Limitation of Liability",
    body: (
      <>
        <p>
          To the fullest extent permitted by applicable law, Algova, its directors, officers, employees and affiliates shall not
          be liable for any direct, indirect, incidental, consequential or special loss or damage, including loss of profits or
          opportunity, arising from market movements, strategy performance, technology failures, the acts or omissions of
          brokers or third parties, or any of the risks described in this Disclosure. Nothing in this Disclosure limits any
          liability that cannot be limited under applicable law. Further details are set out in our{" "}
          <Link to="/terms-and-conditions/">Terms and Conditions</Link>.
        </p>
      </>
    ),
  },
  {
    title: "Amendments to this Disclosure",
    body: (
      <p>
        Algova may revise this Disclosure from time to time to reflect changes in our services, market practices or regulatory
        requirements. The revised version will be published on this page with an updated "Last updated" date. Your continued use
        of the Platform after such publication constitutes acceptance of the revised Disclosure.
      </p>
    ),
  },
  {
    title: "Contact and Queries",
    body: (
      <p>
        If you have any questions regarding this Disclosure or the risks of using the Platform, please write to us through our{" "}
        <Link to="/contact/">Contact page</Link>. We encourage you to raise any query before you begin trading.
      </p>
    ),
  },
];

export default function RiskDisclosure() {
  return (
    <Legal
      title="Risk Disclosure"
      updated="December 3, 2026"
      intro={
        <p>
          Please read this Risk Disclosure carefully and in full before using Algova. Trading in the securities market,
          including through automated algorithmic strategies, involves risk, and it is important that you understand those risks
          and consider whether such trading is appropriate for you.
        </p>
      }
      summary={[
        "Investments in the securities market are subject to market risks, and you may lose some or all of the money you invest.",
        "Algova does not guarantee profits or returns. Past, backtested and simulated performance does not predict future results.",
        "Automated trading carries additional technology, model and execution risks that cannot be fully eliminated.",
        "Your funds and securities remain with your broker. Algova does not hold client money.",
        "Invest only surplus funds you can afford to lose, and seek independent advice if you are unsure.",
      ]}
      clauses={clauses}
    />
  );
}
