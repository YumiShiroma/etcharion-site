import { defineConfig } from "astro/config";

// GitHub Pages, project path. Change these two values together with the
// repository name if the site moves; `npm run check:links` reads the built
// output, so a wrong base is caught before deployment.
export default defineConfig({
  site: "https://yumi_shiroma.github.io",
  base: "/etcharion-site",
  trailingSlash: "always",
  build: {
    format: "directory",
  },
  compressHTML: true,
  devToolbar: {
    enabled: false,
  },
});
