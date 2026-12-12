import Link from "../components/SmartLink"; // keeps the visitor's language
import Legal, { type Clause } from "../components/Legal";
import { seo } from "../site";

export const meta = ({ location }: { location: { pathname: string } }) => seo(location.pathname);

const clauses: Clause[] = [
  {
    title: "Introduction and Scope",
    body: (
      <>
        <p>
          Algova Investments Ltd. ("Algova", "we", "us" or "our") respects your privacy and is committed to protecting the
          personal data you entrust to us. This Privacy Policy ("Policy") explains how we collect, use, store, share and protect
          personal data when you visit algova.in, use the Algova mobile application, join our waitlist, contact us or otherwise
          interact with our services (together, the "Services").
        </p>
        <p>
          This Policy has been prepared in accordance with applicable Indian law, including the Information Technology Act, 2000,
          the rules framed thereunder, and the Digital Personal Data Protection Act, 2023 ("DPDP Act"), to the extent in force.
          By using the Services, you acknowledge that you have read and understood this Policy.
        </p>
      </>
    ),
  },
  {
    title: "Definitions",
    body: (
      <>
        <p>For the purposes of this Policy:</p>
        <ul>
          <li><strong>"Personal Data"</strong> means any data about an individual who is identifiable by or in relation to such data.</li>
          <li><strong>"Processing"</strong> means any operation performed on Personal Data, including collection, storage, use, sharing, disclosure and erasure.</li>
          <li><strong>"Data Principal"</strong> or <strong>"you"</strong> means the individual to whom the Personal Data relates.</li>
          <li><strong>"Service Provider"</strong> means any third party that processes Personal Data on our behalf.</li>
          <li><strong>"Broker"</strong> means the SEBI-registered stock broker with whom you hold a trading and demat account.</li>
        </ul>
      </>
    ),
  },
  {
    title: "Personal Data We Collect",
    body: (
      <>
        <h3>Information you provide to us</h3>
        <ul>
          <li><strong>Waitlist:</strong> your full name, mobile number, the stock broker you use and approximate investment budget.</li>
          <li><strong>Contact form:</strong> your name, mobile number, the topic you select and the contents of your message.</li>
          <li><strong>Account registration:</strong> identity and contact details required to create and operate your Algova account.</li>
          <li><strong>Communications:</strong> information you share when you correspond with us or participate in our programs.</li>
        </ul>
        <h3>Information relating to your broker account</h3>
        <p>
          When you connect a Broker account to the Algova app, we process the information necessary to place orders and to
          display your trades, positions, holdings and performance reports, through your Broker's authorised interfaces. We do
          not request, collect or store your Broker password, transaction PIN or one-time passwords (OTPs), and we do not hold
          your funds or securities.
        </p>
        <h3>Phone contacts (optional, Android app only)</h3>
        <p>
          If you choose to turn on <strong>Sync contacts</strong>, the Algova Android app reads the names and phone numbers
          saved in your phone's contacts and uploads them to our servers, and does so again about once a week while the
          setting is on. We record which account sent each upload and when. The app asks for this only after showing you a
          notice explaining it and only once you tap <strong>Allow</strong>, followed by your phone's own permission request.
          It is off unless you turn it on, and you can use every feature of Algova without it.
        </p>
        <p>
          The separate "Choose from contacts" button on the referral screen opens your phone's contact picker and uses only
          the one number you pick to fill in the invite. That number is not uploaded or stored.
        </p>
        <h3>Information collected automatically</h3>
        <p>
          When you use the Services, certain technical information may be collected automatically, such as your device type,
          operating system, browser type, IP address, pages viewed, date and time of access, and diagnostic data. Details of the
          browser storage we use are set out in the "Cookies and Similar Technologies" section below.
        </p>
      </>
    ),
  },
  {
    title: "Purposes of Processing",
    body: (
      <>
        <p>We process Personal Data only for lawful purposes, including to:</p>
        <ol>
          <li>Provide, operate, maintain and improve the Services;</li>
          <li>Create and administer your account and verify your identity where required;</li>
          <li>Execute trading strategies and generate reports through your connected Broker account;</li>
          <li>Contact you regarding early access, onboarding and the status of your waitlist request;</li>
          <li>Respond to your enquiries, requests and grievances;</li>
          <li>Send service-related communications, including security alerts and changes to our terms;</li>
          <li>Detect, prevent and investigate fraud, misuse, security incidents and unlawful activity;</li>
          <li>Analyse usage to understand demand and improve the user experience;</li>
          <li>Where you have turned on Sync contacts, analyse the synced contacts in aggregate. We use them only for
            analytics: we do not call, message or market to the people in your contacts, and we do not sell or share them; and</li>
          <li>Comply with legal and regulatory obligations and enforce our agreements.</li>
        </ol>
        <p>
          Where we wish to use Personal Data for a purpose materially different from those listed above, we will inform you and,
          where required by law, seek your consent.
        </p>
      </>
    ),
  },
  {
    title: "Consent and Legal Basis",
    body: (
      <>
        <p>
          We process Personal Data on the basis of your consent, which you provide by submitting your information through our
          forms or by using the Services, or on other grounds permitted by applicable law, such as compliance with legal
          obligations. Consent is sought through clear notice and is limited to the Personal Data necessary for the specified
          purpose.
        </p>
        <p>
          You may withdraw your consent at any time, as described in Section 11. Withdrawal does not affect the lawfulness of
          Processing carried out before withdrawal, but may mean that we are unable to continue providing some or all of the
          Services to you.
        </p>
      </>
    ),
  },
  {
    title: "Sharing and Disclosure",
    body: (
      <>
        <p>We do not sell or rent your Personal Data. We may share Personal Data only in the following circumstances:</p>
        <ul>
          <li><strong>With your Broker:</strong> to the extent necessary to place orders and retrieve account information on your instructions.</li>
          <li><strong>With Service Providers:</strong> such as hosting, form-processing, communication and analytics providers, who process data on our behalf under contractual obligations of confidentiality and security.</li>
          <li><strong>With affiliates:</strong> entities under common control with Algova, who shall be bound by this Policy.</li>
          <li><strong>For legal reasons:</strong> where required by law, regulation, legal process or a lawful request of a governmental, regulatory or judicial authority.</li>
          <li><strong>To protect rights:</strong> where reasonably necessary to protect the rights, property or safety of Algova, our users or the public.</li>
          <li><strong>Business transfers:</strong> in connection with a merger, acquisition, restructuring or sale of assets, subject to equivalent protections.</li>
          <li><strong>Phone contacts:</strong> synced contacts are not shared with anyone except our hosting providers, who store them on our behalf.</li>
          <li><strong>With your consent:</strong> for any other purpose disclosed to you at the time of collection.</li>
        </ul>
      </>
    ),
  },
  {
    title: "Cookies and Similar Technologies",
    body: (
      <p>
        Our website does not set cookies. It uses first-party browser storage (localStorage) for two purposes only: remembering
        your light or dark theme, and remembering that a contact message was already sent from your browser so that it is not
        submitted twice. This data stays on your device and is not used to track you. Fonts are served from our own domain, and
        we do not load third-party analytics, advertising or tracking scripts. The Algova mobile application may use secure
        tokens that are strictly necessary to keep your session and broker connection secure. You can clear this data at any
        time through your browser settings, which resets these preferences.
      </p>
    ),
  },
  {
    title: "Data Retention",
    body: (
      <>
        <p>
          We retain Personal Data only for as long as is necessary to fulfil the purposes for which it was collected, or as
          required by applicable law, regulation, tax or accounting requirements, or to establish, exercise or defend legal claims.
        </p>
        <ul>
          <li>Waitlist data is retained until your onboarding is complete or you ask us to remove it, whichever is earlier, unless a longer period is legally required.</li>
          <li>Contact form submissions are retained for as long as reasonably necessary to address your query and maintain records of our correspondence.</li>
          <li>Synced phone contacts are retained while Sync contacts is on. When you turn it off or delete your account, the contacts you uploaded are deleted, except for any phone number that another user has also synced.</li>
          <li>Account and transaction-related data is retained for the duration of your account and thereafter for the period prescribed by law.</li>
        </ul>
        <p>When Personal Data is no longer required, it is securely deleted or anonymised.</p>
      </>
    ),
  },
  {
    title: "Data Security",
    body: (
      <>
        <p>
          We implement reasonable technical, organisational and administrative security measures designed to protect Personal
          Data against unauthorised access, alteration, disclosure, loss or destruction. These include encryption of data in
          transit, access controls based on the principle of least privilege, and the use of reputable infrastructure providers.
        </p>
        <p>
          However, no method of transmission over the internet or of electronic storage is completely secure. While we strive to
          protect your Personal Data, we cannot guarantee its absolute security. In the event of a personal data breach, we will
          take appropriate remedial action and make notifications as required by applicable law.
        </p>
      </>
    ),
  },
  {
    title: "Transfer of Personal Data",
    body: (
      <p>
        Your Personal Data is primarily processed in India. Certain Service Providers may process data on servers located outside
        India. Any such transfer will be undertaken in compliance with applicable law, including any restrictions notified by the
        Government of India, and subject to appropriate safeguards to protect your Personal Data.
      </p>
    ),
  },
  {
    title: "Your Rights",
    body: (
      <>
        <p>Subject to applicable law, including the DPDP Act, you have the right to:</p>
        <ol>
          <li>Obtain a summary of the Personal Data we process about you and the Processing activities undertaken;</li>
          <li>Request the correction, completion or updating of inaccurate or incomplete Personal Data;</li>
          <li>Request the erasure of Personal Data that is no longer necessary for the purpose for which it was collected, unless retention is required by law;</li>
          <li>Withdraw consent previously given, with the same ease with which it was given (for example, turn off
            Sync contacts in the app under Settings → Privacy, which deletes the contacts you uploaded);</li>
          <li>Nominate another individual to exercise your rights in the event of your death or incapacity; and</li>
          <li>Have your grievances redressed in a timely manner.</li>
        </ol>
        <p>
          To exercise any of these rights, please send a request through our <Link to="/contact/">Contact page</Link>, selecting
          "Privacy &amp; data request" as the topic. We may need to verify your identity before acting on your request, and will
          respond within the timelines prescribed by applicable law.
        </p>
      </>
    ),
  },
  {
    title: "Children's Personal Data",
    body: (
      <p>
        The Services are intended solely for individuals who are at least eighteen (18) years of age and competent to contract
        under Indian law. We do not knowingly collect Personal Data from children. If you believe that a child has provided
        Personal Data to us, please contact us and we will take steps to delete it promptly.
      </p>
    ),
  },
  {
    title: "Third-Party Websites and Services",
    body: (
      <p>
        The Services may contain links to, or integrations with, third-party websites and services, including Broker platforms,
        which are governed by their own privacy policies. We are not responsible for the privacy practices or content of such
        third parties and encourage you to review their policies before providing any Personal Data.
      </p>
    ),
  },
  {
    title: "Grievance Redressal",
    body: (
      <>
        <p>
          If you have any concern or complaint regarding the Processing of your Personal Data, please submit it through our{" "}
          <Link to="/contact/">Contact page</Link>, selecting "Grievance" as the topic. Kindly include sufficient detail to enable us
          to identify you and understand your concern.
        </p>
        <p>
          We will acknowledge your grievance and endeavour to resolve it within the timelines prescribed under applicable law. If
          you are not satisfied with our response, you may approach the Data Protection Board of India, once constituted and
          operational, in accordance with the DPDP Act.
        </p>
      </>
    ),
  },
  {
    title: "Changes to this Policy",
    body: (
      <p>
        We may update this Policy from time to time to reflect changes in our practices, Services or legal requirements. The
        revised Policy will be posted on this page with an updated "Last updated" date. Where changes are material, we will
        provide additional notice through the Services. Your continued use of the Services after such changes constitutes
        acknowledgement of the revised Policy.
      </p>
    ),
  },
  {
    title: "Contact Us",
    body: (
      <p>
        For any questions about this Policy or our data practices, please write to us through our{" "}
        <Link to="/contact/">Contact page</Link>. You may also find answers to common questions on our{" "}
        <Link to="/faqs/">FAQ page</Link>.
      </p>
    ),
  },
];

export default function PrivacyPolicy() {
  return (
    <Legal
      title="Privacy Policy"
      updated="December 13, 2026"
      intro={
        <p>
          Your trust matters to us. This Policy describes, in clear terms, what personal data we collect, why we collect it, how
          we protect it, and the choices and rights available to you.
        </p>
      }
      summary={[
        "We collect only the information needed to provide our Services, such as your name and mobile number.",
        "We never ask for or store your broker password, PIN or OTP, and we never hold your funds.",
        "Contact sync is optional, off unless you turn it on, used only for analytics, and deleted when you turn it off.",
        "We do not sell or rent your personal data.",
        "You can request access to, correction of or deletion of your data at any time.",
        "We protect your data with reasonable security measures and retain it only as long as necessary.",
      ]}
      clauses={clauses}
    />
  );
}
