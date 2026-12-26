# Etcharion site

The product site for [Etcharion](https://github.com/YumiShiroma/Etcharion), an
open-source CAM/DFM workstation for PCB fabrication. Static output, no backend,
English and Russian.

## Stack

**Astro 7, static output.** The one-page decision record is
[`docs/stack.md`](docs/stack.md). In short: Home, Download, Docs, Legal and
Support in English and Russian need a shared layout and a data layer, while the
output still has to be plain HTML/CSS for GitHub Pages. Astro gives that without
shipping a client framework; the only JavaScript is the theme switch, the mobile
menu, the OS label on the download button, the pointer crosshair, the scroll
progress line, the screenshot lightbox and a small IntersectionObserver for
scroll reveals.

## Mockups

Ten design directions for the landing live in `mockups/`. They are outside the
Astro build and are served separately:

```bash
python3 -m http.server 4400
# http://127.0.0.1:4400/mockups/
```

The chosen direction is folded into `src/`; `mockups/` is kept only as a
reference and is outside the Astro build.

## Commands

Node 22 or newer; the lockfile is committed.

```bash
npm ci
npm run dev       # http://127.0.0.1:4321/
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

GitHub Pages at the custom domain `etcharion.tech`:

- `astro.config.mjs` sets `site: https://etcharion.tech` and `base: /`;
  `public/CNAME` carries `etcharion.tech`.
- `.github/workflows/pages.yml` builds and deploys on every push to `main`.
- DNS for the apex: four `A` records to `185.199.108.153`, `.109.153`,
  `.110.153`, `.111.153` (and optionally the matching `AAAA` records
  `2606:50c0:8000::153` … `8003::153`); `www` is a `CNAME` to
  `yumishiroma.github.io`.
- In the repository, Settings → Pages → Custom domain must be `etcharion.tech`
  and HTTPS enabled.
- If the domain changes, update `astro.config.mjs`, `public/CNAME` and the
  Pages custom domain together; `npm run check:links` checks the built output.

## Version and downloads

The version is not hand-written into the pages. `src/data/version.json` is the
single source, and `npm run sync-version` derives it the same way the Windows
packaging script does:

- read `version` from `../Etcharion/Cargo.toml`;
- while it is the `0.0.1` placeholder, take the last stage from
  `../Etcharion/docs/metrics-log.md` and append `-dev`.

Set `ETCHARION_REPO` when the program repository is elsewhere.

The Download page links directly to the release assets under
`https://github.com/YumiShiroma/Etcharion/releases/download/v<version>/<file>`
and points at `SHA256SUMS.txt` and the release page. File names are generated
from the version: the Windows x64 NSIS installer (no portable zip is built any
more), the macOS arm64 ZIP and DMG, and the Linux tar.gz, `.deb`, RPM, Arch
package, AppImage and Flatpak bundle. The manual `packages` workflow builds the
artifacts on free GitHub runners; the maintainer attaches them to a release by
hand, and the AUR recipe `etcharion-bin` points at the release tarball. The
download tiles assume the tag `v<version>` exists with those exact asset
names; if a release is missing a file, the link returns GitHub's 404 page.

## Design

The Monolith direction: near-black canvas, 1 px rules, Ubuntu Light text, Hack
for numbers and keys, one amber accent and no cards. The fixed top bar holds the
mark, Home/Download/Docs/Legal/Support, EN/RU and the theme switch; the landing
page pairs a large wordmark with the board, a scrolling format ticker, four
workspaces, a live-capture gallery, the in-app Help and a release table. A
drifting grid, pointer crosshair and scroll progress line supply restrained
motion; `prefers-reduced-motion` turns them off. Inner pages share the split
page head with a CAM or Help capture, or a line icon for Legal and Support.

## Content rules

- Screenshots are live captures of `~/bin/etcharion` on the CM5 Minima board
  from KiCad demos (`/usr/share/kicad/demos/cm5_minima`) only. No mockups, no
  staged renders, no customer boards, no customer names or paths.
- `src/content/legal/` contains `LICENSE.txt`, `THIRD-PARTY.md` and
  `TRADEMARK.md` copied verbatim from the public program repository at commit
  `620f0a2c`. The site renders the first two; the trademark policy is linked to
  the repository so there is one authoritative copy.
- No private working papers, mockups or design sources are used. Every screenshot is a live capture of the running program.

## Before publishing

The owner and repository in `astro.config.mjs` and `src/data/project.ts` are the
ones named by the program's About window and packaging script. Replace them with
the real GitHub account and repository if they differ, then confirm the Pages
URL. The Download page expects the release tag `v<version>` with the asset
names listed above and `SHA256SUMS.txt` attached.

## Screenshot pipeline

The screenshots are full-window captures at 1920 × 1080 from the running
program, including the bottom-left status card. Gallery frames are stored as
1600 × 900 and 800 × 450 WebP and AVIF; the landing hero is a tighter crop at
1600 × 1465 and 800 × 732. The `Picture` component serves AVIF first, WebP
second, with width, height, `srcset` and `sizes`.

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
  components/        top bar, page head, footer, theme switch, wordmark, picture
  content/legal/     LICENSE.txt, THIRD-PARTY.md, TRADEMARK.md
  data/              project constants, version, screenshots
  i18n/              en.ts, ru.ts, getCopy
  layouts/Base.astro document shell, meta, theme bootstrap
  lib/               paths, inline code
  pages/             the five routes; _sections/ holds the page bodies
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
