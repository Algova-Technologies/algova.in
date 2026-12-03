import { useLocation } from "react-router";
import { GET_STARTED_URL, stripLang } from "../site";
import { CtaSplit } from "./WaitlistCta";

// Site-wide waitlist banner above the footer; not shown on the waitlist page itself.
export default function CallToAction() {
  return stripLang(useLocation().pathname) === GET_STARTED_URL ? null : <CtaSplit />;
}
