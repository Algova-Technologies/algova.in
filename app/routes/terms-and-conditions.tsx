import Link from "../components/SmartLink"; // keeps the visitor's language
import Legal, { type Clause } from "../components/Legal";
import { seo } from "../site";

export const meta = ({ location }: { location: { pathname: string } }) => seo(location.pathname);

const clauses: Clause[] = [
  {
    title: "Acceptance of Terms",
    body: (
      <>
        <p>
          These Terms and Conditions ("Terms") constitute a legally binding agreement between you ("you", "your" or "User") and
          Algova Investments Ltd. ("Algova", "we", "us" or "our") governing your access to and use of the website located at
          https://algova.in, the Algova mobile application, and all related services, features and content (together, the
          "Platform").
        </p>
        <p>
          By accessing or using the Platform, you confirm that you have read, understood and agree to be bound by these Terms,
          together with our <Link to="/privacy-policy/">Privacy Policy</Link>, <Link to="/risk-disclosure/">Risk Disclosure</Link>{" "}
          and <Link to="/disclaimer/">Disclaimer</Link>, each of which is
          incorporated by reference. If you do not agree, you must not access or use the Platform.
        </p>
      </>
    ),
  },
  {
    title: "Definitions and Interpretation",
    body: (
      <>
        <ul>
          <li><strong>"Account"</strong> means the account created by you to access the Platform's trading services.</li>
          <li><strong>"Broker"</strong> means the SEBI-registered stock broker with whom you maintain a trading and demat account.</li>
          <li><strong>"Coins"</strong> means the units used to pay for trades executed through the Platform, as described on the Platform.</li>
          <li><strong>"Strategy"</strong> means any rules-based trading algorithm made available through the Platform.</li>
          <li><strong>"Content"</strong> means all text, graphics, software, data, reports and other material available on the Platform.</li>
        </ul>
        <p>
          Headings are for convenience only and do not affect interpretation. Words in the singular include the plural and vice
          versa. The words "including" and "include" shall be deemed to be followed by "without limitation".
        </p>
      </>
    ),
  },
  {
    title: "Eligibility",
    body: (
      <>
        <p>To use the Platform's trading services, you represent and warrant that you:</p>
        <ol>
          <li>Are at least eighteen (18) years of age and competent to enter into a binding contract under the Indian Contract Act, 1872;</li>
          <li>Are a resident of India, or are otherwise permitted by applicable law to use the Platform;</li>
          <li>Hold a valid trading and demat account in your own name with a supported Broker, with KYC duly completed;</li>
          <li>Are not prohibited from dealing in securities by any law, regulator or court order; and</li>
          <li>Will use the Platform only for lawful purposes and in accordance with these Terms.</li>
        </ol>
        <p>Algova reserves the right to refuse access to, or registration on, the Platform at its sole discretion.</p>
      </>
    ),
  },
  {
    title: "Nature of the Services",
    body: (
      <>
        <p>
          Algova provides a technology platform that enables Users to deploy automated, rules-based trading Strategies through
          their own Broker accounts. Orders generated through the Platform are transmitted to and executed by your Broker.
        </p>
        <ul>
          <li>Algova does not accept, hold or manage your funds or securities, which remain at all times with your Broker and depository participant.</li>
          <li>Algova is not a stock broker, and the execution, clearing and settlement of trades are the responsibility of your Broker.</li>
          <li>Unless expressly stated otherwise in writing, Algova does not provide personalised investment advice, and nothing on the Platform constitutes a recommendation to buy, sell or hold any security.</li>
        </ul>
        <p>
          The availability of Strategies, features and supported Brokers may vary and is subject to change, including in response
          to regulatory requirements applicable to algorithmic trading.
        </p>
      </>
    ),
  },
  {
    title: "Account Registration and Security",
    body: (
      <>
        <p>
          You agree to provide accurate, current and complete information during registration and to keep it updated. You are
          solely responsible for maintaining the confidentiality of your login credentials and devices, and for all activities
          that occur under your Account.
        </p>
        <p>
          You must notify us immediately through our <Link to="/contact/">Contact page</Link> of any unauthorised use of your
          Account or any other breach of security. Algova shall not be liable for any loss arising from your failure to safeguard
          your credentials. Algova will never ask for your Broker password, transaction PIN or one-time password (OTP).
        </p>
      </>
    ),
  },
  {
    title: "Broker Authorisation",
    body: (
      <>
        <p>
          By connecting your Broker account to the Platform, you authorise Algova to transmit orders and retrieve account
          information through your Broker's authorised interfaces, in accordance with the Strategy you have activated and the
          settings you have chosen.
        </p>
        <p>
          You acknowledge that your relationship with your Broker is governed by separate terms between you and your Broker, that
          your Broker's charges and requirements apply, and that you may revoke this authorisation at any time through your
          Broker or the Platform. Revocation shall not affect orders already transmitted.
        </p>
      </>
    ),
  },
  {
    title: "Pricing, Coins and Payments",
    body: (
      <>
        <p>
          Trades executed through the Platform are paid for using Coins, in accordance with the pricing published on the Platform
          for your account type at the relevant time. Charges levied by your Broker, the exchanges, depositories and statutory
          authorities are separate and are payable by you.
        </p>
        <ul>
          <li>Algova may revise its pricing from time to time. Revised pricing shall be published on the Platform before it takes effect.</li>
          <li>Promotional or complimentary Coins and coupons are subject to the conditions specified at the time of issue and may be withdrawn or varied.</li>
          <li>Coins have no cash value, are non-transferable, and may not be exchanged for money except as expressly provided by Algova.</li>
          <li>All applicable taxes, including Goods and Services Tax, shall be borne by you unless stated otherwise.</li>
        </ul>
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
          You acknowledge that trading involves substantial risk, that Algova does not guarantee any profit or return, and that
          past, backtested or simulated performance is not indicative of future results. You confirm that you have read and
          understood our <Link to="/risk-disclosure/">Risk Disclosure</Link> and accept sole responsibility for the outcome of
          trades executed through your Account.
        </p>
      </>
    ),
  },
  {
    title: "User Obligations and Prohibited Conduct",
    body: (
      <>
        <p>You agree that you shall not:</p>
        <ol>
          <li>Use the Platform for any unlawful, fraudulent or manipulative purpose, including market manipulation or insider trading;</li>
          <li>Access or attempt to access any Account, system or data without authorisation;</li>
          <li>Reverse engineer, decompile, copy, scrape or extract the Platform's Strategies, software or Content;</li>
          <li>Interfere with or disrupt the integrity, security or performance of the Platform;</li>
          <li>Introduce viruses, malware or any other harmful code;</li>
          <li>Misrepresent your identity or affiliation, or impersonate Algova or any other person;</li>
          <li>Resell, sublicense or commercially exploit the Platform without our prior written consent; or</li>
          <li>Use the Platform in any manner that violates applicable law, regulation or the rules of any exchange or your Broker.</li>
        </ol>
      </>
    ),
  },
  {
    title: "Intellectual Property",
    body: (
      <>
        <p>
          Unless otherwise stated, Algova and/or its licensors own all intellectual property rights in the Platform, including
          its Strategies, software, design, trademarks, logos and Content. All such rights are reserved.
        </p>
        <p>
          Subject to these Terms, you are granted a limited, non-exclusive, non-transferable and revocable licence to access and
          use the Platform for your personal, non-commercial use. You must not republish, sell, rent, sub-license, reproduce,
          duplicate, copy or redistribute any material from the Platform without our prior written consent.
        </p>
      </>
    ),
  },
  {
    title: "User Submissions",
    body: (
      <>
        <p>
          Where the Platform permits you to submit messages, feedback, comments, strategies or other material ("Submissions"), you
          warrant that you are entitled to make such Submissions, that they do not infringe the rights of any third party, and
          that they are not defamatory, offensive, unlawful or commercially solicitous.
        </p>
        <p>
          You grant Algova a non-exclusive, royalty-free licence to use, reproduce and adapt feedback and comments for the purpose
          of operating and improving the Platform. Algova may remove any Submission that it considers inappropriate or in
          breach of these Terms.
        </p>
      </>
    ),
  },
  {
    title: "Hyperlinking to our Platform",
    body: (
      <>
        <p>
          Government agencies, search engines, news organisations and online directory distributors may link to our website
          without prior written approval, provided the link: (a) is not in any way deceptive; (b) does not falsely imply
          sponsorship, endorsement or approval; and (c) fits within the context of the linking party's site.
        </p>
        <p>
          Other organisations wishing to link to the Platform should request approval through our{" "}
          <Link to="/contact/">Contact page</Link>, providing their name, organisation, the URL of their site and the pages they
          intend to link to. No use of Algova's logo or other artwork is permitted for linking without a trademark licence
          agreement.
        </p>
        <h3>Frames</h3>
        <p>
          Without prior written approval, you may not create frames around our web pages that alter in any way the visual
          presentation or appearance of the Platform.
        </p>
      </>
    ),
  },
  {
    title: "Third-Party Services and Links",
    body: (
      <p>
        The Platform may integrate with or contain links to third-party services, including Brokers, data providers and other
        websites. Algova does not control and is not responsible for the content, availability, practices or terms of such third
        parties. Your use of third-party services is at your own risk and subject to their respective terms. We reserve the right
        to request the removal of any link to the Platform, and you agree to remove such links promptly upon request.
      </p>
    ),
  },
  {
    title: "Availability and Modification of the Platform",
    body: (
      <p>
        We endeavour to keep the Platform available and accurate, but we do not warrant that it will be uninterrupted, timely,
        secure or error-free, or that information on it is complete or current. Algova may modify, suspend or discontinue any
        part of the Platform, including any Strategy, at any time, with or without notice, for maintenance, security, regulatory
        or commercial reasons.
      </p>
    ),
  },
  {
    title: "Disclaimer of Warranties",
    body: (
      <>
        <p>
          To the maximum extent permitted by applicable law, the Platform is provided on an "as is" and "as available" basis, and
          Algova excludes all representations, warranties and conditions, whether express or implied, including any implied
          warranties of merchantability, fitness for a particular purpose, accuracy and non-infringement.
        </p>
        <p>Nothing in these Terms shall:</p>
        <ul>
          <li>limit or exclude our or your liability for death or personal injury resulting from negligence;</li>
          <li>limit or exclude our or your liability for fraud or fraudulent misrepresentation;</li>
          <li>limit any of our or your liabilities in any way that is not permitted under applicable law; or</li>
          <li>exclude any of our or your liabilities that may not be excluded under applicable law.</li>
        </ul>
      </>
    ),
  },
  {
    title: "Limitation of Liability",
    body: (
      <>
        <p>
          Subject to Section 15, and to the fullest extent permitted by law, Algova, its directors, officers, employees and
          affiliates shall not be liable for any indirect, incidental, special, consequential or punitive damages, or for any loss
          of profits, revenue, opportunity, data or goodwill, arising out of or in connection with the Platform, whether in
          contract, tort (including negligence), breach of statutory duty or otherwise.
        </p>
        <p>
          Without prejudice to the foregoing, Algova shall not be liable for losses arising from market movements, Strategy
          performance, the acts or omissions of Brokers, exchanges or other third parties, technology failures beyond our
          reasonable control, or your failure to comply with these Terms. Where liability cannot be excluded, Algova's aggregate
          liability shall be limited to the fees actually paid by you to Algova in the three (3) months preceding the event giving
          rise to the claim.
        </p>
      </>
    ),
  },
  {
    title: "Indemnity",
    body: (
      <p>
        You agree to indemnify, defend and hold harmless Algova and its directors, officers, employees and affiliates from and
        against any claims, liabilities, damages, losses and expenses, including reasonable legal fees, arising out of or in any
        way connected with your use of the Platform, your breach of these Terms, your violation of any law or the rights of any
        third party, or content you link to or submit.
      </p>
    ),
  },
  {
    title: "Suspension and Termination",
    body: (
      <>
        <p>
          You may stop using the Platform and close your Account at any time. Algova may suspend or terminate your access to the
          Platform, in whole or in part, with or without notice, if we reasonably believe that you have breached these Terms,
          where required by law or a regulatory authority, or to protect the Platform, other Users or Algova.
        </p>
        <p>
          Termination shall not affect any rights or obligations accrued prior to termination, including obligations in respect
          of trades already executed. Provisions which by their nature should survive termination shall so survive.
        </p>
      </>
    ),
  },
  {
    title: "Force Majeure",
    body: (
      <p>
        Algova shall not be liable for any failure or delay in performance caused by events beyond its reasonable control,
        including acts of God, natural disasters, epidemics, war, terrorism, civil unrest, governmental or regulatory action,
        exchange or Broker outages, failures of telecommunications or power, or cyber-attacks.
      </p>
    ),
  },
  {
    title: "Amendments to these Terms",
    body: (
      <p>
        Algova reserves the right to amend these Terms at any time. Amended Terms shall be published on this page with an
        updated "Last updated" date, and, where changes are material, we will provide reasonable notice through the Platform.
        Your continued use of the Platform after the amended Terms take effect constitutes your acceptance of them.
      </p>
    ),
  },
  {
    title: "Governing Law and Dispute Resolution",
    body: (
      <>
        <p>
          These Terms shall be governed by and construed in accordance with the laws of India. Any dispute arising out of or in
          connection with these Terms shall first be addressed through good-faith discussions, which you may initiate through our{" "}
          <Link to="/contact/">Contact page</Link>.
        </p>
        <p>
          If a dispute is not resolved amicably within thirty (30) days, it shall be subject to the exclusive jurisdiction of the
          competent courts in Maharashtra, India, without prejudice to any statutory remedies available to you. Disputes
          concerning the custody of funds or securities, or the execution of trades by your Broker, shall be addressed through
          the grievance redressal mechanisms of your Broker, the exchanges and SEBI, as applicable.
        </p>
      </>
    ),
  },
  {
    title: "General Provisions",
    body: (
      <ul>
        <li><strong>Entire agreement:</strong> these Terms, together with the documents referenced herein, constitute the entire agreement between you and Algova regarding the Platform.</li>
        <li><strong>Severability:</strong> if any provision is held invalid or unenforceable, the remaining provisions shall continue in full force and effect.</li>
        <li><strong>Waiver:</strong> no failure or delay by Algova in exercising any right shall operate as a waiver of that right.</li>
        <li><strong>Assignment:</strong> you may not assign these Terms without our prior written consent; Algova may assign them in connection with a business transfer.</li>
        <li><strong>Notices:</strong> we may provide notices to you through the Platform or the contact details associated with your Account.</li>
      </ul>
    ),
  },
  {
    title: "Contact",
    body: (
      <p>
        Questions regarding these Terms may be submitted through our <Link to="/contact/">Contact page</Link>.
      </p>
    ),
  },
];

export default function Terms() {
  return (
    <Legal
      title="Terms and Conditions"
      updated="December 3, 2026"
      intro={
        <p>
          Welcome to Algova. These Terms set out the rules that apply when you use our website, app and services. Please read
          them carefully, as they affect your legal rights and obligations.
        </p>
      }
      summary={[
        "You must be 18 or older and hold your own trading and demat account with a supported broker.",
        "Algova is a technology platform: your funds and securities stay with your broker at all times.",
        "Trading involves risk. Algova does not guarantee profits, and you are responsible for trades in your account.",
        "Trades are paid for in coins as per published pricing; broker and statutory charges are separate.",
        "These Terms are governed by the laws of India.",
      ]}
      clauses={clauses}
    />
  );
}
