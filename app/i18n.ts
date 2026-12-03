import { useLocation } from "react-router";
import { langOf, type Lang } from "./site";

export const useLang = () => langOf(useLocation().pathname);

// Each content file exports { en, hi, mr }; hi and mr are typed against en so a missing string fails typecheck.
export const useT = <T,>(text: Record<Lang, T>) => text[useLang()];
