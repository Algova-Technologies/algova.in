import { Link } from "react-router";

type Props = { to: string; className?: string; children: React.ReactNode };

// Internal paths use client-side routing; anything else uses a plain anchor.
export default function SmartLink({ to, ...rest }: Props) {
  if (to.startsWith("/")) return <Link to={to} prefetch="intent" {...rest} />;
  const external = to.startsWith("http");
  return <a href={to} {...(external && { target: "_blank", rel: "noopener noreferrer" })} {...rest} />;
}
