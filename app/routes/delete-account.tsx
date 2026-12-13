import Link from "../components/SmartLink"; // keeps the visitor's language
import Legal, { type Clause } from "../components/Legal";
import { seo } from "../site";

export const meta = ({ location }: { location: { pathname: string } }) => seo(location.pathname);

// Mirrors algova_webapp_api main.erase_account: keep this page in step with it.
const clauses: Clause[] = [
  {
    title: "Delete Your Account in the App",
    body: (
      <>
        <ol>
          <li>Open the Algova app and log in with your mobile number.</li>
          <li>Go to <strong>Profile → Settings</strong>.</li>
          <li>Scroll to <strong>Delete Account</strong> and tap <strong>Delete Account</strong>.</li>
          <li>Enter your 6-digit login PIN in the confirmation box. The account is deleted as soon as the 6th digit is entered.</li>
        </ol>
        <p>
          Your account is deleted at once and you are logged out on every device. If you own business accounts, delete those
          first from the same screen while switched to each business.
        </p>
      </>
    ),
  },
  {
    title: "Request Deletion Without the App",
    body: (
      <p>
        If you can't use the app, send us a request through the <Link to="/contact/">contact form</Link> with the topic{" "}
        <strong>Privacy &amp; data request</strong>, from the name and mobile number registered with Algova. We will verify that the
        account is yours and delete it within 30 days.
      </p>
    ),
  },
  {
    title: "What Is Deleted",
    body: (
      <ul>
        <li>Your name and mobile number.</li>
        <li>Your connected broker login details.</li>
        <li>Business details: PAN, address, contact person and contact mobile.</li>
        <li>All login sessions and push-notification tokens.</li>
        <li>Phone contacts you synced, except for any number that another user has also synced.</li>
      </ul>
    ),
  },
  {
    title: "What Is Kept, and for How Long",
    body: (
      <>
        <p>
          Coin, coupon, referral and trade records, and account activity logs, are kept because they form financial and
          regulatory records. They stay linked only to an anonymised account that no longer holds your name or mobile and can't
          be logged in to. They are retained for the period prescribed by law, then deleted or anonymised.
        </p>
        <p>Coins left in a deleted account are lost. Trading stops when the account is deleted.</p>
      </>
    ),
  },
];

export default function DeleteAccount() {
  return (
    <Legal
      title="Delete Your Algova Account"
      updated="December 13, 2026"
      intro={<p>How to delete your Algova account and data, and what happens to it.</p>}
      summary={[
        "Delete your account in the Algova app: Profile → Settings → Delete Account.",
        "No app? Use the contact form, topic “Privacy & data request”.",
        "Your name, mobile, broker logins and business details are erased.",
        "Coin, referral and trade records are kept, anonymised, as the law requires.",
      ]}
      clauses={clauses}
    />
  );
}
