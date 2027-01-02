// @ts-check

import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://blog.enekoyranzo.dev",
  integrations: [mdx(), sitemap()],
  markdown: {
    // Code colors come from CSS variables (--astro-code-*), see src/styles/global.css
    shikiConfig: { theme: "css-variables" },
  },
});
