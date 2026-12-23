// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from "@tailwindcss/vite";

import icon from "astro-icon";

// https://astro.build/config
export default defineConfig({
  site: "https://arnavgdev.github.io",
  base: "/",

  // Keep the spaces between inline elements. Astro 7 drops them by default,
  // which turns "Jul – Dec 2026" into "Jul– Dec 2026".
  compressHTML: true,

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [
    icon({
      include: {
        mdi: ["*"],
      },
    }),
  ],
});