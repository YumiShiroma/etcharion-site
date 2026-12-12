# Why Astro, not pure HTML

## The job

Four pages — landing, download, docs, legal — plus a 404. The landing carries
the feature grid and the screenshot gallery. Each page has an English and a
Russian route. The navigation, footer, language switch, theme switch, page
metadata and image markup are the same on every page. The output must be static,
because GitHub Pages has no server.

## The options

**Pure HTML + CSS.** No build step, no dependency, the smallest possible
surface. The cost is that the chrome is copied into 10 files. A change to the
theme switch or the download card is a 10-file edit, and the copies drift.
The download file names still need a generator or a manual update, and
screenshots still need a separate conversion step. The "no tooling"
claim only holds while the site is three pages and one language.

**11ty.** Static, small, template-driven, good with Markdown. It would remove
the duplication, but it leaves i18n, typed content, image variants and the
asset pipeline to hand-written filters. That is more custom code than this site
needs.

**Astro.** Static output by default, file-based pages, shared `.astro`
components, a typed frontmatter boundary, content data in TypeScript, and a
built-in image pipeline. A page is a component, so the header, footer and
metadata are written once. The build emits plain HTML/CSS and a few kilobytes
of JavaScript for the theme switch, the mobile menu, the OS label on the
download button and a small IntersectionObserver for scroll reveals. GitHub
Pages serves the result without a Node runtime.

## Decision

Astro 7, static output, no UI framework. The site is small enough that a
framework would be noise, and large enough that copying the chrome into every
route is a maintenance bug waiting to happen.

## Costs and consequences

- One npm toolchain and a lockfile. `npm ci` is the only setup step.
- Astro's version moves; the lockfile pins it. The site uses stable features:
  file routes, `.astro` components, `import.meta.env.BASE_URL` and inline
  scripts.
- The theme switch, menu, OS label and reveal observer are small inline
  scripts, not a hydrated island.
  This keeps the page usable without JavaScript: the default is Dark, and the
  navigation is plain links.
- The checks are plain Node scripts over the built output, not Astro plugins.
  A broken link, a missing `alt` or a contrast regression fails the same way
  regardless of the generator.

## What would change the decision

If the site ever becomes a single English page with no image variants, pure
HTML would be simpler. If it grows a searchable documentation
corpus, a documentation generator (Starlight or 11ty) would be a better fit
than adding pages to this marketing shell.
