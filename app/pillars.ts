import { Brain, Eye, FlaskConical, Layers, ShieldCheck, Target, type LucideIcon } from "lucide-react";
import { useT } from "./i18n";
import COMMON from "./content/common";

// "Why Trust Algova" points, shared by the Home and About pages. Text lives in content/common.ts (same order).
const ICONS: LucideIcon[] = [Brain, Target, ShieldCheck, FlaskConical, Layers, Eye];

export const usePillars = () => useT(COMMON).pillars.map(([title, text], i) => ({ icon: ICONS[i], title, text }));
