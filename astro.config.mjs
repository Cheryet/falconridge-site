// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import postbuild from "./integrations/postbuild.mjs";

// Holding mode (SITE_MODE=holding): builds only the "under construction" page from holding/ instead of the full site
// in src/, so the domain can go live before launch. Remove the variable in Vercel and redeploy to launch the full site.
const holding = process.env.SITE_MODE === "holding";

// Static output, platform-agnostic (see CLAUDE.md Hosting). The form functions live in /api (Vercel Functions).
export default defineConfig({
  site: "https://falconridgemedia.ca",
  output: "static",
  ...(holding ? { srcDir: "./holding" } : {}),
  trailingSlash: "never",
  build: { format: "file", inlineStylesheets: "always" },
  integrations: [
    react(),
    // No sitemap for the holding page: it is noindex.
    ...(holding ? [] : [sitemap({ filter: (page) => !page.includes("/404") })]),
    // Strips HTML comments and fails the build on any delivered image over 200 KB. Allow one by name: { "name.": "reason" }.
    postbuild({ maxImageBytes: 200 * 1024, allow: {} }),
  ],
  // assetsInlineLimit 0: every script is its own file, never inlined, so the CSP needs no 'unsafe-inline' for scripts.
  vite: { plugins: [tailwindcss()], build: { assetsInlineLimit: 0 } },
});
