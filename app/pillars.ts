import { Brain, Eye, FlaskConical, Layers, ShieldCheck, Target, type LucideIcon } from "lucide-react";

// "Why Trust Algova" points, shared by the Home and About pages.
export const PILLARS: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Brain, title: "Intense Research", text: "Every strategy is backed by thorough research." },
  { icon: Target, title: "Optimal Strategies", text: "Carefully designed strategies, tuned and reviewed regularly." },
  { icon: ShieldCheck, title: "Risk Management", text: "Position sizing and risk limits are built into every strategy." },
  { icon: FlaskConical, title: "Backtesting", text: "Strategies are tested on historical data and shadow-traded before going live." },
  { icon: Layers, title: "No Strategy Selection", text: "We choose, test and update the strategies, so you don't have to." },
  { icon: Eye, title: "Complete Transparency", text: "Trade history, performance and daily, weekly and monthly reports in the app." },
];
