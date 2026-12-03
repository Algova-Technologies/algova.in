import { Link } from "react-router";
import { withLang } from "../site";
import { useLang } from "../i18n";

type Props = { to: string; className?: string; children: React.ReactNode } & React.AriaAttributes;

// Internal paths use client-side routing and keep the visitor's language; anything else uses a plain anchor.
export default function SmartLink({ to, ...rest }: Props) {
  const lang = useLang();
  if (to.startsWith("/")) return <Link to={withLang(to, lang)} prefetch="intent" {...rest} />;
  const external = to.startsWith("http");
  return <a href={to} {...(external && { target: "_blank", rel: "noopener noreferrer" })} {...rest} />;
}
