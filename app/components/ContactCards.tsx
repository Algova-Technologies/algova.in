import { ArrowUpRight, CircleHelp, MessageSquareText, Rocket } from "lucide-react";
import IconTile from "./IconTile";
import Section from "./Section";
import SmartLink from "./SmartLink";

const CARDS = [
  { icon: MessageSquareText, title: "Send a message", label: "Use our contact form", to: "/contact/" },
  { icon: CircleHelp, title: "FAQ's", label: "Find quick answers", to: "/faqs/" },
  { icon: Rocket, title: "Join waitlist", label: "Get early access", to: "/waitlist/" },
];

export default function ContactCards() {
  return (
    <Section id="contact" title="Contact" subtitle="Have a question? Here to help.">
      <div className="grid gap-4 sm:grid-cols-3">
        {CARDS.map(({ icon, title, label, to }) => (
          <SmartLink
            key={title}
            to={to}
            className="group relative rounded-2xl border border-zinc-200 p-6 transition hover:border-zinc-300 dark:border-zinc-800 dark:hover:border-zinc-700"
          >
            <ArrowUpRight className="absolute top-6 right-6 size-4 text-zinc-300 transition group-hover:text-zinc-900 dark:text-zinc-600 dark:group-hover:text-white" />
            <IconTile icon={icon} />
            <h3 className="font-semibold text-zinc-900 dark:text-white">{title}</h3>
            <span className="text-sm text-zinc-500 dark:text-zinc-400">{label}</span>
          </SmartLink>
        ))}
      </div>
    </Section>
  );
}
