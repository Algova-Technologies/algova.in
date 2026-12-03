import { useLocation } from "react-router";
import { GET_STARTED_URL } from "../site";
import Button from "./Button";

export default function CallToAction() {
  // No "Get Started" banner on the page it points to.
  if (useLocation().pathname === GET_STARTED_URL) return null;
  return (
    <div className="px-5 py-10">
      <div className="cta-bg mx-auto max-w-6xl overflow-hidden rounded-3xl dark:ring-1 dark:ring-white/10 px-6 py-16 text-center md:py-20">
        <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">Grab your free coins now</h2>
        <p className="mx-auto mt-3 mb-8 max-w-md text-zinc-400">Join the waitlist for early access and free joining coins.</p>
        <Button to={GET_STARTED_URL} variant="light">Get Started</Button>
      </div>
    </div>
  );
}
