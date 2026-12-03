import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [tailwindcss(), reactRouter()],
  build: {
    rollupOptions: {
      output: {
        // One shared chunk for components, icons and site config instead of ~15 tiny requests per page.
        manualChunks: (id) => (/app\/(components|site)|lucide-react/.test(id) ? "ui" : undefined),
      },
    },
  },
});
