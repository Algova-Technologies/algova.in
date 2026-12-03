import { ArrowUpRight, CircleHelp, MessageSquareText, Rocket } from "lucide-react";
import IconTile from "./IconTile";
import Section from "./Section";
import SmartLink from "./SmartLink";
import { useT } from "../i18n";
import COMMON from "../content/common";

const CARDS = [
  { icon: MessageSquareText, to: "/contact/" },
  { icon: CircleHelp, to: "/faqs/" },
  { icon: Rocket, to: "/waitlist/" },
];

export default function ContactCards() {
  const t = useT(COMMON).contactCards;
  return (
    <Section id="contact" title={t.title} subtitle={t.subtitle}>
      <div className="grid gap-4 sm:grid-cols-3">
        {CARDS.map(({ icon, to }, i) => {
          const [title, label] = t.cards[i];
          return (
          <SmartLink
            key={title}
            to={to}
            className="group relative rounded-2xl border border-zinc-200 p-6 transition hover:border-zinc-300 dark:border-zinc-800 dark:hover:border-zinc-700"
          >
            <ArrowUpRight className="absolute top-6 right-6 size-4 text-zinc-300 transition group-hover:text-zinc-900 dark:text-zinc-600 dark:group-hover:text-white" />
            <IconTile icon={icon} />
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">{title}</h3>
            <span className="text-sm text-zinc-500 dark:text-zinc-400">{label}</span>
          </SmartLink>
          );
        })}
      </div>
    </Section>
  );
}
