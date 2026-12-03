import Link from "../components/SmartLink"; // keeps the visitor's language
import Legal, { type Clause } from "../components/Legal";
import { seo } from "../site";

export const meta = ({ location }: { location: { pathname: string } }) => seo(location.pathname);

const clauses: Clause[] = [
  {
    title: "General Information Only",
    body: (
      <p>
        All information on the website https://algova.in and in the Algova mobile application (together, the "Platform") is
        published in good faith and for general information purposes only. Algova Investments Ltd. ("Algova", "we", "us" or
        "our") makes no representations or warranties of any kind, express or implied, about the completeness, reliability,
        accuracy, suitability or availability of the information. Any action you take upon the information on the Platform is
        strictly at your own risk.
      </p>
    ),
  },
  {
    title: "Not Investment Advice",
    body: (
      <>
        <p>
          Nothing on the Platform constitutes, or should be construed as, investment, financial, legal, accounting or tax advice,
          or an offer, recommendation or solicitation to buy, sell or hold any security or to adopt any investment strategy.
        </p>
        <p>
          Content relating to algorithmic trading, strategies, pricing, illustrations and performance is provided for general
          information and educational purposes. It does not take into account your investment objectives, financial situation or
          particular needs. You should consider whether any information is appropriate for you and, where appropriate, seek
          independent advice from a SEBI-registered investment adviser before making any investment decision.
        </p>
      </>
    ),
  },
  {
    title: "Investment Risk",
    body: (
      <>
        <p>
          <strong>Investments in the securities market are subject to market risks. Read all related documents carefully before investing.</strong>
        </p>
        <p>
          The value of investments and any income from them can fall as well as rise, and you may not recover the amount you
          invested. Please read our <Link to="/risk-disclosure/">Risk Disclosure</Link> in full before using the Platform.
        </p>
      </>
    ),
  },
  {
    title: "No Guarantee of Returns or Performance",
    body: (
      <>
        <p>
          Algova does not promise, assure or guarantee any profit, income or rate of return. Words such as "steady", "reliable",
          "consistent" and "effortless" describe our objectives and approach, not a guaranteed outcome.
        </p>
        <p>
          Past performance, and results derived from backtesting or shadow (simulated) trading, are not reliable indicators of
          future results. Simulated results have inherent limitations and may not reflect the impact of actual market conditions,
          costs or execution.
        </p>
      </>
    ),
  },
  {
    title: "Forward-Looking Statements",
    body: (
      <p>
        Statements on the Platform regarding our mission, vision, plans, future features or programs, including programs marked
        "coming soon", are forward-looking in nature. They reflect our current intentions and are subject to change without notice.
        Actual outcomes may differ materially, and no such statement should be relied upon as a commitment.
      </p>
    ),
  },
  {
    title: "Brokers and Third-Party Services",
    body: (
      <p>
        Trades are executed through your own stock broker. Algova does not hold client funds or securities and is not
        responsible for the services, charges, availability, errors, omissions, solvency or conduct of any broker, exchange,
        depository, data provider or other third party.
      </p>
    ),
  },
  {
    title: "Accuracy of Information and Data",
    body: (
      <p>
        While we endeavour to keep information on the Platform accurate and up to date, market data, prices and other information
        may be delayed, incomplete or inaccurate, and may be provided by third parties. We do not warrant the accuracy or
        timeliness of such information and shall not be liable for any reliance placed upon it.
      </p>
    ),
  },
  {
    title: "External Links",
    body: (
      <>
        <p>
          The Platform may contain hyperlinks to external websites. While we strive to provide only quality links to useful and
          ethical websites, we have no control over the content and nature of these sites. Links to other websites do not imply a
          recommendation of, or endorsement for, all the content found on these sites. Site owners and content may change without
          notice, and this may occur before we have the opportunity to remove a link which may have become inappropriate.
        </p>
        <p>
          When you leave the Platform, other sites may have different privacy policies and terms which are beyond our control.
          Please review the privacy policies and terms of service of such sites before engaging in any business or providing any
          information.
        </p>
      </>
    ),
  },
  {
    title: "Limitation of Liability",
    body: (
      <p>
        To the fullest extent permitted by applicable law, Algova shall not be liable for any loss or damage, whether direct,
        indirect, incidental or consequential, including loss of profits or data, arising out of or in connection with the use
        of, or reliance on, the Platform or any information contained in it. Further details are set out in our{" "}
        <Link to="/terms-and-conditions/">Terms and Conditions</Link>.
      </p>
    ),
  },
  {
    title: "Impersonation and Fraud",
    body: (
      <p>
        Algova does not offer guaranteed or assured returns, will never ask for your broker password, PIN or OTP, and will never
        request that you transfer money to a personal account. Any person or entity making such claims or requests in Algova's
        name is not authorised by us. Please report such incidents through our <Link to="/contact/">Contact page</Link>.
      </p>
    ),
  },
  {
    title: "Consent",
    body: <p>By using the Platform, you hereby consent to this Disclaimer and agree to its terms.</p>,
  },
  {
    title: "Updates",
    body: (
      <p>
        Should we update, amend or make any changes to this Disclaimer, those changes will be prominently posted on this page
        with an updated "Last updated" date.
      </p>
    ),
  },
  {
    title: "Contact Us",
    body: (
      <p>
        If you require any further information or have any questions about this Disclaimer, please contact us through our{" "}
        <Link to="/contact/">Contact page</Link>.
      </p>
    ),
  },
];

export default function Disclaimer() {
  return (
    <Legal
      title="Disclaimer"
      updated="December 3, 2026"
      intro={<p>Please read this Disclaimer carefully. It explains the basis on which information is provided on Algova's website and app, and the limits of our responsibility.</p>}
      summary={[
        "Information on Algova is for general purposes only and is not investment advice.",
        "Investing involves risk. Algova does not guarantee profits or returns.",
        "Past, backtested and simulated results do not predict future performance.",
        "Your broker, not Algova, holds your funds and executes your trades.",
        "Algova never asks for passwords, OTPs or money transfers to personal accounts.",
      ]}
      clauses={clauses}
    />
  );
}
