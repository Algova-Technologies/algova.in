import { useLocation } from "react-router";
import { GET_STARTED_URL } from "../site";
import { CtaSplit } from "./WaitlistCta";

// Site-wide waitlist banner above the footer; not shown on the waitlist page itself.
export default function CallToAction() {
  return useLocation().pathname === GET_STARTED_URL ? null : <CtaSplit />;
}
