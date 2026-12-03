import { ArrowRight } from "lucide-react";
import SmartLink from "./SmartLink";

type Props = { to: string; variant?: "primary" | "light"; children: React.ReactNode };

const styles = {
  primary: "bg-brand text-white hover:bg-brand-light",
  light: "bg-white text-zinc-900 hover:bg-zinc-100",
};

export default function Button({ to, variant = "primary", children }: Props) {
  return (
    <SmartLink
      to={to}
      className={`group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium shadow-sm transition ${styles[variant]}`}
    >
      {children}
      <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
    </SmartLink>
  );
}
