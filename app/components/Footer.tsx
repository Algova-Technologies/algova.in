import { Link } from "react-router";
import { LINK_GROUPS } from "../site";
import Logo from "./Logo";
import SmartLink from "./SmartLink";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 px-5 pt-16 pb-10 dark:border-zinc-800">
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-3 lg:grid-cols-[2fr_repeat(3,1fr)]">
        <div className="space-y-4 sm:col-span-3 lg:col-span-1">
          <Logo />
          <p className="max-w-xs text-sm leading-6 text-zinc-500 dark:text-zinc-400">
            Automated algo trading for everyone. Connect. Invest. Relax.
          </p>
          <SocialLinks />
        </div>
        {LINK_GROUPS.map((g) => (
          <div key={g.title}>
            <h4 className="mb-3 text-sm font-medium text-zinc-900 dark:text-white">{g.title}</h4>
            <ul className="space-y-1 text-sm">
              {g.links.map((l) => (
                <li key={l.label}>
                  <SmartLink to={l.to} className="inline-block py-1.5 text-zinc-500 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white">
                    {l.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-14 max-w-6xl space-y-4 border-t border-zinc-200 pt-8 text-xs leading-5 text-zinc-500 dark:border-zinc-800 dark:text-zinc-500">
        <p>
          Investments in the securities market are subject to market risks. Read all related documents carefully before
          investing. Past performance does not guarantee future returns.{" "}
          <Link to="/risk-disclosure/" className="underline underline-offset-2 hover:text-zinc-900 dark:hover:text-white">Read our Risk Disclosure</Link>.
        </p>
        <div className="flex flex-col justify-between gap-2 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Algova Investments Ltd. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Made in India
            <span role="img" aria-label="Indian flag" className="flex h-3 w-[18px] flex-col overflow-hidden rounded-[2px] ring-1 ring-zinc-200 dark:ring-zinc-700">
              <span className="flex-1 bg-[#FF9933]" />
              <span className="grid flex-1 place-items-center bg-white"><span className="size-[3px] rounded-full bg-[#000080]" /></span>
              <span className="flex-1 bg-[#138808]" />
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
