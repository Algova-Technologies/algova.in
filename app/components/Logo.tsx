import SmartLink from "./SmartLink";
import { useT } from "../i18n";
import COMMON from "../content/common";

export default function Logo() {
  return (
    <SmartLink to="/" className="flex items-center gap-3" aria-label={useT(COMMON).nav.home}>
      <img src="/logo.png" alt="" width={52} height={52} className="size-11 shrink-0 sm:size-13" />
      <span className="flex flex-col leading-none">
        <span className="text-2xl font-semibold sm:text-[28px] tracking-tight text-zinc-900 dark:text-white">Algova</span>
        <span className="mt-0.5 text-xs font-medium tracking-wide whitespace-nowrap text-brand dark:text-indigo-400">Connect. Invest. Relax.</span>
      </span>
    </SmartLink>
  );
}
