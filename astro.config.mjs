import { defineConfig } from "astro/config";

// GitHub Pages at the custom domain `etcharion.tech` (public/CNAME).
// `npm run check:links` reads the built output, so a wrong base or site is
// caught before deployment.
export default defineConfig({
  site: "https://etcharion.tech",
  base: "/",
  trailingSlash: "always",
  build: {
    format: "directory",
  },
  compressHTML: true,
  devToolbar: {
    enabled: false,
  },
});
