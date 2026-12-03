import { ArrowRight, BellRing, Check, Coins, Gift, HandCoins, Headset, Rocket, ShieldCheck, Sparkles, Ticket, Zap, type LucideIcon } from "lucide-react";
import { Link } from "react-router";
import { GET_STARTED_URL as TO } from "../site";
import SmartLink from "./SmartLink";

// A family of "Join the waitlist" cards in different looks, so pages can repeat the call to action without repeating a design.
// Claims stay within what the site already promises: early access, free joining coins, joining coupon, guided onboarding.

const Wrap = ({ children, wide }: { children: React.ReactNode; wide?: boolean }) => (
  <div className="px-5 py-8 md:py-10">
    <div className={`mx-auto ${wide ? "max-w-6xl" : "max-w-4xl"}`}>{children}</div>
  </div>
);

const Pill = ({ dark, children = "Join Waitlist" }: { dark?: boolean; children?: React.ReactNode }) => (
  <span
    className={`inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium shadow-sm transition group-hover:gap-3 ${
      dark ? "bg-white text-zinc-900 group-hover:bg-zinc-100" : "bg-brand text-white group-hover:bg-brand-light"
    }`}
  >
    {children} <ArrowRight className="size-4" />
  </span>
);

// 1. Slim strip: whole card is the link; pulsing bell.
export function CtaStrip({ text = "Free joining coins for early members.", sub = "Spots open in batches. Reserve yours now." }: { text?: string; sub?: string }) {
  return (
    <Wrap>
      <SmartLink
        to={TO}
        className="group flex flex-col items-center gap-4 rounded-2xl border border-brand/20 bg-brand/5 p-4 text-center transition duration-300 hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-lg hover:shadow-brand/10 sm:flex-row sm:text-left dark:border-indigo-500/20 dark:bg-indigo-500/10"
      >
        <span className="relative grid size-11 shrink-0 place-items-center rounded-xl bg-brand text-white dark:bg-indigo-500">
          <span className="absolute inset-0 animate-ping rounded-xl bg-brand/40 [animation-duration:2s]" />
          <BellRing className="relative size-5 transition group-hover:rotate-12" />
        </span>
        <span className="flex-1">
          <span className="block text-sm font-semibold text-zinc-900 dark:text-white">{text}</span>
          <span className="block text-sm text-zinc-500 dark:text-zinc-400">{sub}</span>
        </span>
        <Pill />
      </SmartLink>
    </Wrap>
  );
}

// 2. Animated gradient border that keeps rotating.
export function CtaGlow({ title = "Early access is open", text = "Join the waitlist and be among the first to let Algova trade for you." }: { title?: string; text?: string }) {
  return (
    <Wrap>
      <SmartLink to={TO} className="group relative block overflow-hidden rounded-3xl p-px">
        <span aria-hidden className="absolute -inset-[150%] animate-[turn_6s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0_70%,var(--color-brand)_85%,#34d399_95%,transparent)]" />
        <span className="relative flex flex-col items-center gap-6 rounded-[calc(1.5rem-1px)] bg-white px-6 py-10 text-center md:flex-row md:px-10 md:text-left dark:bg-zinc-950">
          <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-linear-to-br from-brand to-indigo-400 text-white shadow-lg shadow-brand/30 transition duration-300 group-hover:scale-110 group-hover:rotate-6">
            <Rocket className="size-7" />
          </span>
          <span className="flex-1">
            <span className="block text-2xl font-semibold tracking-tight text-zinc-900 dark:text-white">{title}</span>
            <span className="mt-1 block text-zinc-500 dark:text-zinc-400">{text}</span>
          </span>
          <Pill>Reserve my spot</Pill>
        </span>
      </SmartLink>
    </Wrap>
  );
}

// 3. Split card: gradient headline panel + perks list.
export function CtaSplit() {
  const perks: [LucideIcon, string][] = [
    [Zap, "Early access when new spots open"],
    [Coins, "Free joining coins"],
    [Ticket, "Joining coupon for a free introductory period"],
    [Headset, "Guided onboarding with our team"],
  ];
  return (
    <Wrap wide>
      <div className="grid overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-xl shadow-brand/5 transition duration-300 hover:shadow-2xl hover:shadow-brand/10 md:grid-cols-2 dark:border-zinc-800 dark:bg-zinc-900/60">
        <div className="relative overflow-hidden bg-linear-to-br from-brand to-indigo-400 p-8 text-white md:p-10">
          <span aria-hidden className="absolute -right-16 -bottom-16 size-56 animate-float rounded-full bg-white/10 blur-xl" />
          <Sparkles className="mb-4 size-8" />
          <h2 className="text-3xl font-semibold tracking-tight">Grab your free coins now</h2>
          <p className="mt-2 text-indigo-100">Join the waitlist today. It takes less than a minute.</p>
          <SmartLink to={TO} className="group mt-8 inline-block"><Pill dark>Join Waitlist</Pill></SmartLink>
        </div>
        <ul className="grid content-center gap-3 p-8 md:p-10">
          {perks.map(([Icon, t]) => (
            <li key={t} className="group flex items-center gap-3 rounded-xl p-2 transition hover:translate-x-1 hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand/10 text-brand transition group-hover:scale-110 dark:bg-indigo-500/15 dark:text-indigo-400">
                <Icon className="size-4" />
              </span>
              <span className="text-sm text-zinc-700 dark:text-zinc-300">{t}</span>
            </li>
          ))}
        </ul>
      </div>
    </Wrap>
  );
}

// 4. Three clickable tiles; icons flip on hover.
export function CtaTiles({ title = "Why join the waitlist?" }: { title?: string }) {
  const tiles: [LucideIcon, string, string][] = [
    [Zap, "Get early access", "Be first in line when spots open."],
    [HandCoins, "Collect free coins", "Free joining coins for early members."],
    [Gift, "Unlock your coupon", "A free introductory service period."],
  ];
  return (
    <Wrap wide>
      <p className="mb-5 text-center text-sm font-medium text-brand dark:text-indigo-400">{title}</p>
      <div className="grid gap-4 sm:grid-cols-3">
        {tiles.map(([Icon, t, d]) => (
          <SmartLink
            key={t}
            to={TO}
            className="group relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-transparent hover:bg-brand hover:shadow-xl hover:shadow-brand/25 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:bg-indigo-500"
          >
            <span className="mb-4 grid size-11 place-items-center rounded-xl bg-brand/10 text-brand transition duration-500 group-hover:bg-white/20 group-hover:text-white group-hover:[transform:rotateY(180deg)] dark:bg-indigo-500/15 dark:text-indigo-400">
              <Icon className="size-5" />
            </span>
            <span className="block font-semibold text-zinc-900 transition group-hover:text-white dark:text-white">{t}</span>
            <span className="block text-sm text-zinc-500 transition group-hover:text-indigo-100 dark:text-zinc-400">{d}</span>
            <ArrowRight className="absolute top-6 right-6 size-4 -translate-x-2 text-white opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
          </SmartLink>
        ))}
      </div>
    </Wrap>
  );
}

// 5. Scrolling ribbon of benefits around a central button. Pauses on hover.
export function CtaMarquee() {
  const chips = ["Early access", "Free joining coins", "Joining coupon", "Guided onboarding", "Funds stay with your broker", "Daily, weekly & monthly reports", "No trading knowledge needed"];
  const row = [...chips, ...chips];
  return (
    <Wrap wide>
      <div className="group overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-50 py-10 text-center dark:border-zinc-800 dark:bg-zinc-900/40">
        <h2 className="px-6 text-2xl font-semibold tracking-tight text-zinc-900 md:text-3xl dark:text-white">Everything you get by joining early</h2>
        <div className="relative my-8 [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]">
          <div className="flex w-max animate-[marquee_30s_linear_infinite] gap-3 pr-3 group-hover:[animation-play-state:paused]">
            {row.map((c, i) => (
              <span key={i} aria-hidden={i >= chips.length} className="flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm whitespace-nowrap text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
                <Check className="size-4 text-emerald-500" /> {c}
              </span>
            ))}
          </div>
        </div>
        <SmartLink to={TO} className="group/b inline-block"><span className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-medium text-white shadow-lg shadow-brand/30 transition hover:scale-105 hover:bg-brand-light">Join the Waitlist <ArrowRight className="size-4 transition group-hover/b:translate-x-1" /></span></SmartLink>
      </div>
    </Wrap>
  );
}

// 6. Dark card with a glow that follows the pointer.
export function CtaSpotlight({ title = "Your spot is waiting", text = "Let research-backed algorithms work for you while your funds stay in your own broker account." }: { title?: string; text?: string }) {
  const move = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <Wrap wide>
      <SmartLinkSpot onPointerMove={move}>
        <span aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100 [background:radial-gradient(400px_circle_at_var(--x,50%)_var(--y,50%),rgb(99_102_241/0.35),transparent_60%)]" />
        <span aria-hidden className="pointer-events-none absolute inset-0 [background:radial-gradient(60%_120%_at_50%_0%,rgb(99_102_241/0.3),transparent_70%)]" />
        <span className="relative mx-auto flex max-w-2xl flex-col items-center text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-zinc-300">
            <ShieldCheck className="size-3.5 text-emerald-400" /> Your funds stay with your broker
          </span>
          <span className="text-3xl font-semibold tracking-tight text-white md:text-4xl">{title}</span>
          <span className="mt-3 mb-8 text-zinc-400">{text}</span>
          <Pill dark>Join the Waitlist</Pill>
        </span>
      </SmartLinkSpot>
    </Wrap>
  );
}

// Anchor with pointer handler (SmartLink doesn't forward events).
const SmartLinkSpot = ({ onPointerMove, children }: { onPointerMove: React.PointerEventHandler<HTMLAnchorElement>; children: React.ReactNode }) => (
  <Link
    to={TO}
    prefetch="intent"
    onPointerMove={onPointerMove}
    className="group relative block overflow-hidden rounded-3xl bg-zinc-950 px-6 py-16 ring-1 ring-white/10 md:py-20"
  >
    {children}
  </Link>
);
