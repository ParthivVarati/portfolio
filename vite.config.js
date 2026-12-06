import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import portfolioHtml from "./scripts/portfolio-html.mjs";

export default defineConfig({
  plugins: [react(), portfolioHtml()],
  server: {
    port: 5173
  }
});
