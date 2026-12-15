# Etcharion site

The product site for [Etcharion](https://github.com/yumi_shiroma/etcharion), an
open-source CAM/DFM workstation for PCB fabrication. Static output, no backend,
English and Russian.

## Stack

**Astro 7, static output.** The one-page decision record is
[`docs/stack.md`](docs/stack.md). In short: four pages in two
languages need a shared layout and a data layer, while the output still has to
be plain HTML/CSS for GitHub Pages. Astro gives that
without shipping a client framework; the only JavaScript is the theme switch,
the mobile menu, the OS label on the download button and a small
IntersectionObserver for scroll reveals.

## Mockups

Ten design directions for the landing live in `mockups/`. They are outside the
Astro build and are served separately:

```bash
python3 -m http.server 4400
# http://127.0.0.1:4400/mockups/
```

The chosen direction is folded into `src/`; the other nine and the `mockups/`
folder are then deleted.

## Commands

Node 22 or newer; the lockfile is committed.

```bash
npm ci
npm run dev       # http://127.0.0.1:4321/etcharion-site/
npm run serve     # build, then preview in one command
npm run build     # static dist/
npm run check     # types, build, links, spelling, contrast
```

`npm run check` is the gate. It runs:

- `astro check` — TypeScript and Astro diagnostics.
- `astro build` — the real static output.
- `scripts/check-links.mjs` — every internal link and asset, anchors,
  `lang`, `title`, `h1` and `alt` attributes.
- `cspell` — English spelling; Russian text is ignored by the Cyrillic
  pattern in `cspell.json`.
- `scripts/check-contrast.mjs` — WCAG AA for the text pairs the pages use in
  both site themes.

## Deployment

GitHub Pages, project path:

- `astro.config.mjs` sets `site: https://yumi_shiroma.github.io` and
  `base: /etcharion-site`.
- `.github/workflows/pages.yml` builds and deploys on every push to `main`.
- The repository must be named `etcharion-site` for the project path to match.
  If the owner or repository changes, update `astro.config.mjs`,
  `src/data/project.ts` and the workflow together. `npm run check:links` reads
  the built output, so a wrong base fails before deployment.

For a custom domain, add `public/CNAME`, change `site` and `base` to the
domain root (`base: /`), and update the same links. The base is used by every
page and asset, so one value is enough.

## Version and downloads

The version is not hand-written into the pages. `src/data/version.json` is the
single source, and `npm run sync-version` derives it the same way the Windows
packaging script does:

- read `version` from `../Etcharion/Cargo.toml`;
- while it is the `0.0.1` placeholder, take the last stage from
  `../Etcharion/docs/metrics-log.md` and append `-dev`.

Set `ETCHARION_REPO` when the program repository is elsewhere. The current
value is `0.0.1223-dev`.

The Download page links to **GitHub Releases**. The installer and portable
file names are generated from the version, so they stay in step with the
program. The maintainer attaches both files to a release by hand; if the
release list is empty the page says so and points at the source build. Linux
has no published package and the page says that too.

## Design

The site follows the program's chrome: a fixed left rail like the program's
dock, a workspace column on the right, near-black canvas, 1 px rules, 4 px
corners, a single amber accent, Ubuntu Light for text and Hack for numbers and
keys. The main surfaces are panel cards with a mono header strip; the landing
page pairs the canvas card with a small status inspector for version, license
and platforms, and adds format tags and a canvas HUD. Motion is limited to a
scanning highlight, hover lifts and staggered reveals; there are no stock
illustrations or soft marketing shadows. Below 1000 px the rail becomes the
compact top bar. The landing is product-first: one board crop, four jobs, eight
feature cards, eight screenshots, a download call to action and an open-source
strip. The hero image is capped at 42 vh and letterboxes on a dark grid, so the
whole first block fits a 1440 × 950 viewport. Build and release internals stay
out of the product pages; the Linux source commands are inside a collapsed block
on Download and the command line is collapsed on Docs.

## Content rules

- Screenshots are live captures of `~/bin/etcharion` on
  `sample_pcb_for_figcraft` only. No mockups, no staged renders, no customer
  boards, no customer names or paths.
- `src/content/legal/` contains `LICENSE.txt`, `THIRD-PARTY.md` and
  `TRADEMARK.md` copied verbatim from the public program repository at commit
  `ed24d7f1`. The site renders the first two; the trademark policy is linked
  to the repository so there is one authoritative copy.
- No private working papers, mockups or design sources are used. Every screenshot is a live capture of the running program.

## Before publishing

The owner and repository in `astro.config.mjs` and `src/data/project.ts` are the
ones named by the program's About window and packaging script. Replace them
with the real GitHub account and repository if they differ, then confirm the
Pages URL. The release page starts empty until the maintainer attaches the
installer and the portable zip; the Download page says so.

## Screenshot pipeline

The screenshots are full-window captures at 1920 × 1080 from the running
program; the bottom status card is cleaned out so no local path appears.
Gallery frames are stored as 1600 × 900 and 800 × 450 WebP and AVIF; the landing
hero is a tighter crop at 1600 × 1465 and 800 × 732. The `Picture` component
serves AVIF first, WebP second, with width, height, `srcset` and `sizes`.

Used in the site:

| File | What it shows |
| --- | --- |
| `hero-board` | Tight crop of the CAM canvas for the landing page |
| `cam-overview` | CAM view with a selected copper region and the inspector |
| `dfm-report` | DFM report against a rigid-fab profile |
| `panel-2x2` | 2 × 2 tab-routed panel with rails, fiducials and mouse bites |
| `stencil` | Stencil dock with paste layers and aperture overrides |
| `export` | Export dialog with six format cards; NC Mill is marked as coming later |
| `help` | Help & shortcuts window |
| `reports` | Reports window on the D-codes tab |
| `apertures` | Aperture editor with a 4.50 mm circle |

The source PNGs are not committed; only the compressed assets are. To replace
one, capture the full 1920 × 1080 window, resize to 1600 × 900 and 800 × 450,
and write the four files with the same base name.

## Layout

```text
src/
  assets/fonts/      Ubuntu Light and Hack subsets (WOFF2)
  components/        left rail, mobile header, footer, theme switch, wordmark
  content/legal/     LICENSE.txt, THIRD-PARTY.md, TRADEMARK.md
  data/              project constants, version, screenshots
  i18n/              en.ts, ru.ts, getCopy
  layouts/Base.astro document shell, meta, theme bootstrap
  lib/               paths, inline code
  pages/             the four routes; _sections/ holds the shared page bodies
  pages/ru/          the Russian routes
  styles/global.css  tokens from crates/ui/src/theme.rs and layout
scripts/             link, contrast, version checks
public/              fonts, images, logo, favicon, og.jpg
```

## Accessibility

- Two palettes on the site: Dark (the default) and Light, from the program's
  Dark and Light tokens. The switch is keyboard reachable and stores the choice
  in `localStorage`.
- The document has a skip link, one `h1` per page, visible focus rings, a
  keyboard-operable mobile menu (`Escape` closes it) and `aria-current` on the
  active navigation item.
- Images carry descriptive `alt` text; decorative marks use `alt=""`.
- Motion is not required; `prefers-reduced-motion` turns off smooth scrolling,
  transitions and the reveal observer, and leaves every section visible.
- `npm run check:contrast` covers the text pairs actually used; the palette
  values themselves are unchanged from `crates/ui/src/theme.rs`.
