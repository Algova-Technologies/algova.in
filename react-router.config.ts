import type { Config } from "@react-router/dev/config";
import { ROUTES } from "./app/site";
import postbuild from "./scripts/postbuild";

// Static site: every page is prerendered to build/client/<path>/index.html.
export default {
  ssr: false,
  prerender: ROUTES.map((r) => r.path),
  buildEnd: ({ reactRouterConfig, viteConfig }) => {
    if (!viteConfig.env.VITE_FIREBASE_PROJECT_ID || !viteConfig.env.VITE_FIREBASE_API_KEY)
      console.warn("\n⚠ VITE_FIREBASE_PROJECT_ID / VITE_FIREBASE_API_KEY are not set: waitlist and contact forms will show an error instead of sending.\n");
    postbuild(`${reactRouterConfig.buildDirectory}/client`);
  },
} satisfies Config;
