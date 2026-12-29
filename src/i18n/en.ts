export const en = {
  meta: {
    siteName: "Etcharion",
    keywords: {
      home: "open source CAM, DFM software, PCB fabrication, Gerber viewer, ODB++ viewer, IPC-2581, Excellon, DXF, IPC-D-356A, PCB panelization, solder stencil, etch compensation, film compensation, Linux, Windows, macOS",
      download: "Etcharion download, open source CAM, DFM software, Windows installer, macOS arm64, Linux packages, AppImage, Flatpak, Debian, RPM, Arch",
      docs: "Etcharion documentation, Gerber import, ODB++ import, IPC-2581, DFM rules, etch compensation, film compensation, panelization, stencil, netlist, CLI, JSON recipes",
      legal: "GPL-3.0-or-later, open source license, Etcharion trademark",
      support: "support Etcharion, Boosty, DaLink, open source PCB software",
    },
    home: {
      title: "Etcharion — open-source CAM/DFM software for PCB fabrication",
      description:
        "Open-source CAM/DFM software for PCB fabrication: import Gerber, Excellon, ODB++, IPC-2581 and DXF, check DFM against a fabricator profile, panelize, prepare a stencil and export. Free on Linux, Windows and macOS.",
    },
    features: {
      title: "Features — Etcharion",
      description:
        "Viewer and layers, DFM profiles, reports, panelization, stencil, apertures, import and export, and the in-app Help.",
    },
    screenshots: {
      title: "Screenshots — Etcharion",
      description:
        "Live captures of Etcharion on the CM5 Minima board from KiCad demos: CAM view, DFM report, panel, stencil, export, reports, apertures and Help.",
    },
    download: {
      title: "Download — Etcharion",
      description:
        "Windows 10/11 x64 installer, macOS arm64 bundle, Linux packages (tar.gz, Debian, RPM, Arch/AUR, AppImage, Flatpak), source build and first-launch checks.",
    },
    docs: {
      title: "Documentation — Etcharion",
      description:
        "Quick start, the in-app Help with 53 topics, DFM, panel and stencil workflows, libraries, automation, command-line tools and troubleshooting.",
    },
    license: {
      title: "Legal — Etcharion",
      description:
        "Etcharion is free software under GPL-3.0-or-later. The full license, the trademark policy and third-party notices.",
    },
    thirdParty: {
      title: "Third-party notices — Etcharion",
      description:
        "Every bundled font, icon and logo with its license and copyright, and the reproduced non-GPL terms.",
    },
    support: {
      title: "Support — Etcharion",
      description:
        "Support Etcharion through Boosty or DaLink, or help by reporting bugs and testing boards.",
    },
    notFound: {
      title: "Page not found — Etcharion",
      description: "That page is not on the board.",
    },
  },
  nav: {
    home: "Home",
    features: "Features",
    screenshots: "Screenshots",
    download: "Download",
    docs: "Docs",
    license: "Legal",
    support: "Support",
  },
  common: {
    language: "Language",
    theme: "Theme",
    themeDark: "Dark",
    themeLight: "Light",
    menu: "Menu",
    primaryNav: "Primary navigation",
    footerNav: "Footer navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    skip: "Skip to content",
    source: "Source",
    issues: "Issues",
    releases: "Releases",
    version: "Version",
    developmentBuild: "Release",
    readMore: "Read more",
    backHome: "Back to the home page",
    english: "English",
    russian: "Russian",
    onThisPage: "On this page",
  },
  footer: {
    blurb:
      "A native CAM/DFM workstation for PCB fabrication. Open source, local, Linux, Windows and macOS.",
    product: "Product",
    project: "Project",
    legal: "Legal",
    screenshots: "Screenshots",
    docs: "Documentation",
    download: "Download",
    source: "Source code",
    releases: "Releases",
    issues: "Issue tracker",
    license: "License",
    thirdParty: "Third-party notices",
    trademark: "Trademark policy",
    copyright: "© 2026 Etcharion project.",
    local: "No account, no telemetry. Boards are opened and checked locally.",
    sample: "Screenshots use the CM5 Minima board from KiCad demos only.",
  },
  home: {
    eyebrow: "Open source · CAM / DFM",
    title: "CAM/DFM workstation for PCB fabrication.",
    lede:
      "Import, inspect and edit fabrication data, run DFM, compensate etching and film, panelize, prepare stencils and check netlists — locally, with no account. Linux, Windows and macOS.",
    heroEyebrow: "Open source · CAM / DFM",
    heroTitle: "Open-source CAM/DFM workstation for PCB fabrication.",
    heroLede:
      "Import, inspect and edit fabrication data, run DFM, compensate etching and film, panelize, prepare stencils and check netlists — locally, with no account. Linux, Windows and macOS.",
    heroAlt:
      "The CM5 Minima board from KiCad demos on the canvas: copper, silkscreen and the board outline.",
    heroCaption: "cm5_minima · 15 layers",
    canvasLayers: "15 layers",
    heroTags: [
      "Gerber X2",
      "Excellon",
      "ODB++",
      "IPC-2581",
      "IPC-D-356A",
      "DFM",
      "Etch & film",
      "Panels",
      "Stencil",
    ],
    workEyebrow: "Workflow",
    workTitle: "One workspace, the whole handoff.",
    workLede:
      "Import, review, edit, check, compensate, panelize, stencil and release without exporting to another tool.",
    screenshotsEyebrow: "Screenshots",
    closerTitle: "A closer look.",
    closerLede:
      "The layer stack and a DFM run on the CM5 Minima board from KiCad demos. Both are live captures, not mockups.",
    openEyebrow: "Open source",
    platforms: "Platforms",
    openTitle: "Open source. Local by default.",
    openBody:
      "GPL-3.0-or-later. No account, no telemetry, no upload. Boards are opened, edited and checked on your machine; the optional update check is off by default.",
    openSource: "Source code",
    openLicense: "License",
    versionPrefix: "Release",
    primary: "Download for Windows",
    linuxPrimary: "Download for Linux",
    macosPrimary: "Download for macOS",
    otherPrimary: "Download",
    secondary: "See features",
    tertiary: "See the workflow",
    scenarios: {
      eyebrow: "Four jobs",
      title: "From the first file to the release package.",
      lede:
        "The same workspace covers review, editing, DFM, etch and film compensation, panelization, stencils, netlist checks and the release package. You do not export to another tool between the steps.",
      items: [
        {
          num: "01",
          title: "Open the fabrication data",
          body: "Gerber X2, Excellon drill and mill, ODB++, IPC-2581, DXF and IPC-D-356A. Layer stack, apertures, drill tools, parts and nets in one scene; saved as an encrypted .etchio project.",
          link: "Open the layer stack",
        },
        {
          num: "02",
          title: "Run DFM against a fab profile",
          body: "Start from a rigid, flex, rigid-flex or HDI template or a published capability table, set the limits you need, and get findings with the measured value and the limit beside them. Waivers keep the reason; accept and release gate the build.",
          link: "See the DFM workflow",
        },
        {
          num: "03",
          title: "Build the panel",
          body: "Array the board, add rails or inner rails, choose V-cut, routed tabs or mixed attachment, place fiducials, mouse bites, vents and bad-board marks, and keep the panel as a document.",
          link: "See panelization",
        },
        {
          num: "04",
          title: "Prepare the stencil",
          body: "Generate paste from the pads, set expansion and thickness, check area and aspect ratios, override apertures, save a recipe, choose a frame, and export the stencil layers.",
          link: "See the stencil",
        },
      ],
    },
  },
  v12: {
    indexWorkspaces: ["CAM", "DFM", "PANEL", "STENCIL"],
    workspaces: {
      no: "01 / Workspaces",
      title: "Four workspaces. The tools live on the ribbon.",
      lede:
        "CAM, DFM, Panel and Stencil are the four places a board stops being a drawing and becomes a fabrication document. Each workspace keeps its own tools and its own document.",
      rows: [
        {
          num: "01",
          title: "CAM",
          body: "Viewer, layers, selection, measure, editing, apertures, libraries, reports, import and export.",
          meta: "view / edit",
          points: [
            "GPU canvas: Gerber X2, Excellon, ODB++, IPC-2581, DXF and .etchio projects; layers, drills, overlays, nets and components in one scene.",
            "Layer stack with visibility, types, sides and colours; 14 layer colour themes plus hand-coloured layers; dark, light and midnight themes.",
            "Selection filter, picking and snapping, measure, D-code and net labels, part references, millimetres or mils.",
            "Editing with undo/redo: move, copy, rotate, mirror, delete, join or split, width, oversize/undersize, trim and cut with copper gap control, align layers and datum.",
            "Draw traces, place flashes, quick parts, footprints and components; edit apertures and reuse project libraries.",
            "Pour layers, compare revisions with diff, inspect stackup, and print or save reports to CSV.",
            "Import and export Gerber, Excellon, ODB++, IPC-2581 and DXF with explicit name, precision and unit options.",
          ],
        },
        {
          num: "02",
          title: "DFM",
          body: "Profiles, rules, net-aware checks, waivers and the release gate.",
          meta: "check",
          points: [
            "Profiles from rigid, flex, rigid-flex and HDI templates or a blank form; limits and the source URL stay editable.",
            "30+ rules: trace width and spacing, copper to edge, annular ring, drill range and hole spacing, via and microvia limits, mask, paste, silkscreen, assembly and panel checks.",
            "Net-aware checks: extract connectivity from copper or load an IPC-D-356A netlist; touching copper on one net is not a short.",
            "Findings carry the rule, measured value, limit, layer and compared objects; issues are marked on the board with filter tabs and one-click navigation.",
            "Waive deviations with a reason; reports in the window, Markdown and JSON; accept and release gate the package, including the fail-on severity.",
            "A stale report is marked after an edit; the CLI returns a status code for CI.",
          ],
        },
        {
          num: "03",
          title: "Panel",
          body: "Array, rails, V-cut, routed tabs, mouse bites, fiducials, vents and bad-board marks.",
          meta: "array",
          points: [
            "Columns, rows, gap, stacking and 90° rotation, rail width, rail sides and inner rails.",
            "V-cut, routed tabs or mixed attachment; tab width and depth, holes per tab, mouse-bite drill, keepout and manual or repeated tabs.",
            "Fiducials on top, bottom or both with mask openings; vent holes in rails; bad-board marks.",
            "Dedicated Panel_Route, Panel_Rails, Mouse-bite, V-Cut and Vents layers; the panel specification is saved in the .etchio project.",
            "The panel is an ordinary board: view, DFM, export, diff and release work on it the same way.",
            "Limits: one source board per panel; vendor-specific panel formats and combo-panelization are not implemented yet.",
          ],
        },
        {
          num: "04",
          title: "Stencil",
          body: "Paste openings, expansion, thickness, ratios, recipes, frames and fiducials.",
          meta: "paste",
          points: [
            "Stencil is its own document linked to the board or panel, with separate edits, origin and undo history.",
            "Paste openings generated from pads; explicit expansion and thickness; area-ratio and aspect-ratio checks with warnings.",
            "Per-aperture overrides and reusable recipes; reusable apertures and project libraries.",
            "Frame from the library or a Gerber frame referenced by path; fiducials and frame centre as origin.",
            "Export the stencil job; paste layers read and write as Gerber; the document is kept in the project archive.",
            "CAM and DFM keep editing the source board and never see the stencil copy.",
          ],
        },
      ],
      toolsNote:
        "Ribbon: move, copy, mirror, trim and cut with copper gap control, oversize/undersize, align, draw traces, flashes, quick parts, datum, measure, apertures, libraries, reports and more. File → Save a copy for sharing writes a password-protected or plain project; Preferences adds a recovery password and the opt-in update check.",
    },
    gallery: {
      no: "02 / Gallery",
      title: "Captured from the running program.",
      note:
        "No mockups, no staged renders and no customer boards. The board is CM5 Minima from KiCad demos; click any frame to enlarge it.",
    },
    help: {
      no: "03 / In the app",
      title: "F1 is the manual.",
      lede:
        "53 topics with 38 embedded clips, search and a separate EN/RU reading language. The shortcut reference is one key away.",
      rows: [
        { num: "F1", title: "Help & shortcuts", body: "53 topics, 16 walkthroughs with 38 clips, glossary and search." },
        { num: "⇧F1", title: "Shortcut reference", body: "Every binding, straight from the table the program uses." },
        { num: "EN", title: "Reading language", body: "The guide language can differ from the interface language." },
        { num: "53", title: "Topics", body: "Window, layers, selection, editing, apertures, panels, stencil, DFM, film, netlist, reports, files, origins, preferences, keyboard, limits, troubleshooting, plus command and ribbon reference." },
      ],
    },
    distros: [
      { no: "TGZ", name: "Portable tarball", body: "Portable tarball with the binary, desktop entry, icons and docs." },
      { no: "DEB", name: "Debian / Ubuntu", body: "Debian / Ubuntu package, built on Ubuntu 24.04." },
      { no: "RPM", name: "Fedora / RHEL / openSUSE", body: "Fedora / RHEL / openSUSE package from the repository spec." },
      { no: "ARCH", name: "Arch / CachyOS", body: "Arch / CachyOS package; the AUR etcharion-bin recipe is prepared." },
      { no: "APP", name: "AppImage", body: "One file with the same Vulkan runtime requirement." },
      { no: "FLAT", name: "Flatpak", body: "Flatpak bundle for io.github.yumi_shiroma.Etcharion." },
    ],
    releaseNo: "04 / Release",
    releaseLede:
      "Linux, Windows 10/11 x64 and macOS arm64. Packages, installer or a source build.",
    credit: "KiCad demos",
  },

  features: {
    eyebrow: "Features",
    title: "The whole handoff, in one workspace.",
    lede:
      "Eight parts of the workspace. The screenshots are from the current build.",
    items: {
      view: {
        title: "Viewer and layers",
        body:
          "Open the data a board is fabricated from and keep its structure. The layer stack, the drill tools and the object details stay in one scene.",
        bullets: [
          "Gerber RS-274X/X2/X3 and Excellon drill and mill open into one board.",
          "ODB++ jobs and IPC-2581 documents carry their own layers and nets.",
          "Layer stack with type, side, colour, visibility and object counts.",
          "14 layer colour themes in Preferences → Look; hand-coloured layers are kept.",
          "Selection filter across layers, apertures, drill, parts, nets and findings.",
          "Object inspector: type, position, net, layer, side, D-code, shape, size and polarity.",
          "Measure, grid or object snap, D-code labels, part references and fit.",
        ],
      },
      dfm: {
        title: "DFM and profiles",
        body:
          "A profile is a set of limits, not a black box. Templates keep the fabricator's source, so a number can be traced to the table it came from.",
        bullets: [
          "Profiles are built from a published capability table; the template keeps its source URL and retrieval date.",
          "Rules cover trace width, spacing, copper to edge, drill range, annular ring, mask, silkscreen, paste, hole spacing, via and microvia limits.",
          "Net-aware checks: extract connectivity or import an IPC-D-356A netlist; touching copper on the same net is not a short.",
          "Each finding names the rule, measured value, limit, layer and compared objects; a waiver keeps the reason.",
          "Findings are marked on the board; the checklist filters errors, warnings and information.",
          "A stale report is marked after an edit; run the check again when the board moves.",
        ],
      },
      reports: {
        title: "Reports",
        body:
          "The appendix tables answer the questions that are not about drawing. A report is a table over a layer scope, not a screenshot.",
        bullets: [
          "Six tabs: D-codes, BOM, netlist, part centroids, NC tools and test points.",
          "Layer scope, undefined-only filter and a row filter.",
          "Save as CSV; print preview; print through CUPS when available.",
          "D-codes, drill tools, parts and nets use the same data as the viewer.",
        ],
      },
      panels: {
        title: "Panels",
        body:
          "Panelization produces an ordinary board with the source layers plus the features it adds, so the result is edited and exported like any other board.",
        bullets: [
          "Columns, rows, gap, rail width, rail sides, ratio tolerance and rotation.",
          "V-cut, tabs or mixed attachment; routed border; mouse-bite holes; vents.",
          "Fiducials on top, bottom or both, with matching mask openings.",
          "The cell follows the board outline, not the drawing bounds.",
          "The panel is stored as a document with its own undo and saved beside the board.",
        ],
      },
      stencil: {
        title: "Stencil",
        body:
          "Stencil is a document of its own. Entering the mode copies the board or the built panel; paste, openings, fiducials and drawing edits land in the copy.",
        bullets: [
          "CAM and DFM keep editing the source and never see the stencil copy.",
          "Paste windows are generated from pads; expansion and thickness are explicit.",
          "Recipes keep per-aperture overrides so a job can be repeated on another board.",
          "Frame library: rectangles or Gerber frames read by reference; the frame is exported as Frame.gbr.",
          "Collect fiducials; the pad summary flags area and aspect warnings.",
          "The stencil has its own origin and undo stack.",
        ],
      },
      apertures: {
        title: "Apertures",
        body:
          "The aperture is where a Gerber becomes geometry. The editor shows the outline the renderer will use, not a separate drawing.",
        bullets: [
          "Aperture library and editor.",
          "Create a code from a shape or from a Gerber; edit the D-code and preview the outline.",
          "Apply one code to every object with it in a single undo step; add the shape to the library.",
          "Stencil apertures use the same editor with a pad-and-opening preview.",
        ],
      },
      exchange: {
        title: "Import and export",
        body:
          "The import side accepts the formats a fab receives. The export side writes the same data back with explicit options.",
        bullets: [
          "Import Gerber, Excellon, ODB++ and IPC-2581; open .etchio projects, including by double-click in the file manager.",
          "Export Gerber X2, ODB++, IPC-2581, NC Drill and DXF.",
          "Options: mm/mil, 4:4/4:5/4:6, layer/Protel/KiCad names, X2 attributes; drill zeros, one file, G85 slots; DXF units.",
          "The CLI also writes a release package, revision diff, assembly drawing, BOM, positions, test points and OBJ/STL solids.",
          "NC Mill is not implemented yet and says so in the export dialog.",
        ],
      },
      help: {
        title: "Help",
        body:
          "The program carries its own reference. It is written as a walkthrough, not a list of buttons, and it travels with the build.",
        bullets: [
          "F1 opens Help & shortcuts; Shift+F1 opens the shortcut reference.",
          "53 topics with 38 embedded clips and search.",
          "The reading language can differ from the interface language with the EN/RU chips.",
          "Topics cover the window, layers, selection, editing, apertures, panels, stencil, DFM, reports, files, origins, preferences, keyboard, limits and troubleshooting.",
          "The long first-run guide is in docs/help-guide.md (Russian).",
        ],
      },
    },
  },
  screenshotsPage: {
    eyebrow: "Screenshots",
    openFull: "Open the full image",
    title: "Captured from the running program.",
    lede:
      "No mockups, no staged renders and no customer boards. Every frame is a live capture of the current build on the CM5 Minima board from KiCad demos.",
    note:
      "The board is CM5 Minima from KiCad demos. The checks are real; the profile is a published fabricator table.",
    items: {
      cam: {
        caption: "CAM view",
        alt:
          "The CAM workspace: a 15-layer stack on the left, the CM5 Minima board in the centre with one copper region selected, and an inspector on the right listing the region's layer, side and position.",
        note: "15 layers, a selected copper region and the object inspector.",
      },
      dfm: {
        caption: "DFM report",
        alt:
          "The DFM workspace after a run: count cards for errors and warnings, the top rules, a checklist of findings on the right, and a selected copper-to-plated-hole finding with its measured value and limit.",
        note: "A rigid-fab profile, the checklist and a selected finding with its limit.",
      },
      panel: {
        caption: "Panel",
        alt:
          "A 2 by 2 tab-routed panel of the CM5 Minima board with rails, fiducials and mouse bites, the Panelize controls on the left and the panel's layer stack on the right.",
        note: "A 2 × 2 panel with tabs, rails and fiducials: 152.40 × 158.40 mm.",
      },
      stencil: {
        caption: "Stencil",
        alt:
          "The Stencil workspace: target Board or Panel, expansion and thickness fields, the aperture list, the frame card and the paste layers.",
        note: "Paste layers, per-aperture overrides and the frame card.",
      },
      export: {
        caption: "Export",
        alt:
          "The Export dialog with cards for Gerber X2, ODB++, IPC-2581, NC Drill, DXF and NC Mill, plus the destination and file fields.",
        note: "Gerber X2, ODB++, IPC-2581, NC Drill and DXF; NC Mill is marked as coming later.",
      },
      help: {
        caption: "Help",
        alt:
          "The Help and shortcuts window: a topic list on the left, the Getting started page in the centre, a search field and EN/RU chips at the top.",
        note: "53 topics, 38 embedded clips, search and a separate EN/RU reading language.",
      },
      reports: {
        caption: "Reports",
        alt:
          "The Reports window on the D-codes tab: six tabs above a table of layer, D-code, shape, angle, flashes, draws and totals, with Save and Print at the bottom.",
        note: "D-codes, BOM, netlist, centroids and NC tools; CSV and print.",
      },
      apertures: {
        caption: "Apertures",
        alt:
          "The Aperture editor: a D-code selector, shape palette, size field, and a large preview of a 4.50 mm circle on a grid.",
        note: "A 4.50 mm circle in the aperture editor, with the shape palette and preview.",
      },
    },
  },
  download: {
    eyebrow: "Download",
    title: "Download Etcharion.",
    lede:
      "Windows 10/11 x64, macOS arm64 and Linux x86_64. Choose a package or build from source.",
    versionLabel: "Release",
    releaseLink: "Download package",
    releaseNoteCommon:
      "All files are attached to the GitHub release; verify downloads against",
    releasePage: "Release page",
    windows: {
      eyebrow: "Windows",
      title: "Windows 10/11 x64",
      indexNote: "NSIS installer for x64 · Vulkan first, DX12 second",
      body:
        "The per-user NSIS installer contains the program, LICENSE and THIRD-PARTY.md, and creates Start Menu and Desktop shortcuts. The current package has no portable zip.",
      installer: "Installer",
      homeLabel: "Windows installer",
      requirementsTitle: "Before installing",
      installerNote:
        "Per-user install; the uninstaller removes the program and shortcuts but keeps your settings.",
      primary: "Download installer",
      requirements: [
        "Windows 10 or 11, x64.",
        "Vulkan first and DX12 second: if neither backend reports an adapter, the window names both and exits.",
        "No Visual C++ redistributable is needed: the MSVC runtime is linked statically.",
        "The installer is not code-signed yet, so SmartScreen may warn on first launch.",
      ],
      unblockTitle: "Unblock the installer first",
      unblockBody:
        "A downloaded setup carries the Mark of the Web, and Windows can block it without a message. Right-click the file, open Properties, tick Unblock before running it, or run:",
      unblockCommand: 'powershell -NoProfile -Command "Unblock-File .\\Etcharion-*-x64-setup.exe"',
    },
    macos: {
      eyebrow: "macOS",
      title: "macOS on Apple Silicon",
      indexNote: "ZIP and DMG for Apple Silicon · Metal",
      homeLabel: "macOS bundle (arm64)",
      body:
        "An arm64 application bundle for macOS 12 and newer, drawn with Metal.",
      zip: "ZIP",
      zipTitle: "Application archive",
      zipNote: "Etcharion.app in an archive for dragging into Applications.",
      dmg: "DMG",
      dmgTitle: "Disk image",
      dmgNote: "The same bundle as a disk image.",
      primary: "Download",
      requirementsTitle: "Requirements",
      requirements: [
        "macOS 12 or newer, Apple Silicon (arm64).",
        "A Metal-capable GPU; no Vulkan runtime is needed. Headless commands run without a GPU.",
        "Ad-hoc signed and not notarized: Gatekeeper asks you to confirm the first launch.",
      ],
      gatekeeperTitle: "Open the first download",
      gatekeeperBody:
        "In Finder, right-click Etcharion.app and choose Open, or clear the quarantine attribute:",
      gatekeeperCommand: "xattr -dr com.apple.quarantine /Applications/Etcharion.app",
    },
    linux: {
      title: "Linux",
      indexTitle: "Linux x86_64",
      indexNote: "tar.gz, .deb, RPM, Arch/AUR, AppImage, Flatpak",
      packagesLabel: "Linux packages",
      distroTitle: "Packages for the common Linux families.",
      distroBody:
        "The same binary with desktop entry, AppStream metadata, icons and documentation. The window needs a Vulkan 1.2 driver; pick a package or build from source below.",
      runtimeTitle: "Runtime",
      runtimeNote:
        "Packages do not bundle Vulkan drivers. The window needs a Vulkan 1.2 driver such as mesa-vulkan-drivers, vulkan-intel, vulkan-radeon or vulkan-nvidia; the headless commands work without a GPU. Printing to a system printer uses CUPS lp.",
      body:
        "Build from source with the pinned Rust toolchain. The same source produces the Windows installer, the macOS bundle and every Linux package.",
      buildLink: "Build from source on Linux",
      requirementsTitle: "Build requirements",
      requirements: [
        "Linux on X11 or Wayland.",
        "Rust 1.100.1 (pinned in rust-toolchain.toml; MSRV 1.95).",
        "A Vulkan 1.2 driver: Intel, AMD, NVIDIA or lavapipe.",
        "A C linker, pkg-config, the X11/Wayland and libxkbcommon headers, and the Vulkan loader.",
      ],
      apt: "Debian and Ubuntu:",
      aptCommand:
        "sudo apt install build-essential pkg-config libxkbcommon-dev libwayland-dev libvulkan-dev mesa-vulkan-drivers",
      clone: "Clone and run:",
      commands: [
        "git clone https://github.com/YumiShiroma/Etcharion.git",
        "cd etcharion",
        "cargo run --release --package etcharion-app",
      ],
      openBoard: "Open a board straight away:",
      openCommand: "cargo run --release --package etcharion-app -- view path/to/board",
      check: "The repository gate:",
      checkCommand: "cargo xtask check",
    },
    after: {
      title: "First launch",
      heading: "Open a board. Press F1.",
      lede: "The same shortcuts work on every platform; files stay on the machine.",
      stepsTitle: "Steps",
      steps: [
        "Open a Gerber folder, a single Gerber or drill file, an ODB++ job folder or archive, an IPC-2581 file, a DXF drawing or an .etchio project.",
        "Press F to fit the board; F1 opens Help & shortcuts.",
      ],
      logTitle: "If no window appears",
    },
    verify: {
      title: "Verify the build",
      body:
        "The package README names the commit it was built from. The version and the adapters the program sees can be checked without opening a board:",
      commands: ["Etcharion version", "Etcharion gpu-probe --list", "Etcharion.exe version > version.txt"],
    },
    source: {
      title: "Source",
      indexTitle: "Build from source",
      indexNote: "Rust 1.100.1 · X11 or Wayland · Vulkan 1.2",
      body:
        "Etcharion is GPL-3.0-or-later. The source, the issue tracker and the release list are in the public repository; the site has its own repository.",
      link: "Open the repository",
    },
  },


  docs: {
    eyebrow: "Documentation",
    title: "Get to the first board, then read the Help.",
    lede:
      "The program ships its own reference: 53 topics, 38 embedded clips, search and a separate EN/RU reading language. This page is the short path into the workflows, formats, CLI and limits.",
    quick: {
      eyebrow: "Quick start",
      title: "Open, fit, inspect.",
      steps: [
        {
          title: "Open the data",
          body:
            "Use File → Open, or start with `etcharion-app view <path>`. A Gerber folder, a single Gerber or drill file, an ODB++ job folder or archive, an IPC-2581 file, a DXF drawing and an .etchio project all open the same way.",
        },
        {
          title: "Fit and look",
          body:
            "Press F to fit the free area, Shift+F for the whole window. Drag or use the wheel to pan and zoom. The layer stack on the left shows type, side, colour, visibility and object counts.",
        },
        {
          title: "Pick and measure",
          body:
            "Click an object; drag a box to add a set; Esc clears it; Tab cycles through what is under the cursor. The inspector shows the type, position, net, layer, side, D-code, shape, size and polarity. Measure is on the ribbon, with grid or object snap in the Coords card.",
        },
        {
          title: "Open the Help",
          body:
            "F1 opens Help & shortcuts: 53 topics, 16 walkthroughs with 38 embedded clips, search and the shortcut reference (Shift+F1). The EN/RU chips change the reading language of the guide; the interface language stays as set in Preferences → Look.",
        },
        {
          title: "Save and share",
          body:
            "`Ctrl+S` writes an encrypted `.etchio` v7 container. `File → Save a copy for sharing…` creates a password-only copy for another machine; tick `Save without password` for a plain v6 ZIP. `Preferences → Files → Recovery password` adds an optional recovery slot to ordinary saves.",
        },
      ],
    },
    project: {
      title: "Project in four steps",
      steps: [
        "Open or import a board and save it with Ctrl+S: every save is an encrypted .etchio v7 container.",
        "The installation key lives outside the project: ~/.config/etcharion/project.key on Linux and macOS, %APPDATA%\\etcharion\\project.key on Windows. Copy it to open the same projects on another installation.",
        "Use File → Save a copy for sharing… for a password-only copy; tick Save without password for a plain v6 .etchio anyone can read.",
        "Set Preferences → Files → Recovery password to add a recovery slot; it opens ordinary saves if the installation key is lost.",
      ],
      note:
        "A forgotten password cannot be recovered. A copy saved without a password has no encryption.",
    },
    workflows: {
      eyebrow: "Workflows",
      title: "Six jobs, five steps or less.",
    },
    dfm: {
      title: "DFM in five steps",
      steps: [
        "Switch to DFM.",
        "Press New profile, choose a rigid, flex, rigid-flex or HDI template or start empty, set a service level, copper foil and IPC class, then Create.",
        "Run DFM. The dock shows error, warning and info counts; the right column fills with the checklist.",
        "Open a group and click a finding to keep its layer, mark the place and move the camera to it.",
        "Waive a conscious deviation with a reason, then Check Again after an edit; accept and release gate the build on findings.",
      ],
      note:
        "A profile can also be passed on the command line: etcharion dfm <path> --profile <id-or-file>. The CLI reads the same dfm-profiles.json that the window writes.",
    },
    panel: {
      title: "Panel in four steps",
      steps: [
        "Switch to Panel.",
        "Set columns, rows, gap, rail width, rail sides, inner rails, ratio tolerance and rotation.",
        "Choose V-cut, routed tabs or mixed attachment; set tab width and depth, holes per tab, mouse-bite drill, fiducial side, vent count and bad-board marks.",
        "Press Build panel. The panel is an ordinary board and is stored as a document; edit it and save it with the project.",
      ],
    },
    stencil: {
      title: "Stencil in four steps",
      steps: [
        "Switch to Stencil and choose the target: the source board or the built panel.",
        "Set the expansion and the stencil thickness; generate the paste and check the area and aspect ratio warnings.",
        "Override individual apertures if a pad needs it; save the recipe or edit named recipes in Recipes… to repeat the job.",
        "Choose a frame from the library or import a Gerber frame, then export the stencil layers.",
      ],
      note:
        "The stencil is a copy. CAM and DFM keep editing the source; the stencil has its own edits, origin and undo stack.",
    },
    film: {
      title: "Etch & film in three steps",
      steps: [
        "Open Etch & film compensation or run `etcharion film <path>`.",
        "Set etch growth from copper thickness, outer plating and etch factor, or override a side; set X/Y film scale in ppm and choose datum origin or board centre.",
        "Review the live per-layer preview, warnings and report, then apply. Etch growth runs before film scale and lands as undoable edits with a note in the stackup.",
      ],
      note:
        "Only copper layers receive etch growth; supported aperture shapes scale exactly, unsupported forms stay as they are and are listed in warnings. Clearance-aware local compensation is not automatic yet.",
    },
    netlist: {
      title: "Netlist in four steps",
      steps: [
        "Extract connectivity from copper geometry in the DFM or Netlist tools, or import an IPC-D-356A netlist.",
        "Apply the netlist to DFM: matched pads receive names and touching copper on the same net is not a short.",
        "Run `check-nets` for a standalone connectivity check and `netlist-compare` to compare geometry with an IPC-D-356A netlist.",
        "Run `testpoints` to list probe candidates with a minimum size and write CSV, JSON or an IPC-D-356A test netlist.",
      ],
      note:
        "There is no vendor-specific flying-probe or test-coupon generator yet; the outputs are neutral test points, CSV, JSON and IPC-D-356A.",
    },
    formats: {
      eyebrow: "Formats",
      title: "What goes in, what comes out.",
      lede: "The readers accept the data a fab receives and the writers return the same data with explicit options.",
      head: ["Format", "Reading", "Writing"],
      rows: [
        ["Gerber RS-274X/X2/X3", "Layers, apertures, arcs, regions with holes, attributes and nets", "Gerber with name, precision and X2 attribute options"],
        ["Excellon", "Holes, tools, slots and routed mills", "NC drill: separate or single file, decimal/leading/trailing zeros, routed or G85 slots"],
        ["ODB++", "Job directory, ZIP and .tgz; layers, surfaces, holes, nets, components and pins", "ODB++ job directory"],
        ["IPC-2581", "Layers, pads, primitives, inline features, nets, components and pins", "IPC-2581 XML"],
        ["DXF", "Lines, arcs, circles, polylines, solids, units; blocks/inserts and HATCH contours", "R12 DXF in mm or mil"],
        ["IPC-D-356A", "Read and apply nets to DFM; test points and netlist compare", "Test netlist through testpoints --ipc356"],
        [".etchio", "v6 ZIP archives and v7 encrypted projects", "v7 encrypted container"],
        ["Other outputs", "—", "Assembly PDF, BOM CSV, positions CSV, 3D OBJ/STL, JSON and Markdown reports"],
      ],
    },
    limits: {
      eyebrow: "Limits",
      title: "What is not there yet.",
      lede: "The current release is honest about the gaps; these stay manual or planned.",
      items: [
        ["Etch & film", "No clearance-aware local etch compensation; thermal, donut and macro shapes in the film pass are handled conservatively and reported in warnings."],
        ["CAM editing", "No teardrops, pad shaving, copper thieving, sliver or acid-trap fixing. Geometry editing is not a full CAM350-class kernel."],
        ["NC, test and panel", "No NC routing toolpaths or machine post-processors (HPGL, Sieb & Meyer and similar), no drill-order optimiser, no vendor flying-probe or test-coupon output, no combo-panelization with different boards on one panel."],
        ["HDI and rigid-flex", "No dedicated coverlay, stiffener or bend-radius rules yet; layer types, templates and microvia fields exist."],
        ["Updates and platforms", "No automatic installation of updates; the update check is opt-in, opens no connection from the application itself and downloads nothing. Windows is not code-signed; macOS is arm64 only, ad-hoc signed and not notarized."],
      ],
    },
    cli: {
      eyebrow: "Command line",
      title: "Headless, when you need it.",
      command: "Command",
      what: "What it does",
      body:
        "The same binary opens the interface, exports artwork and runs the checks headlessly. These are the commands a first-time user is most likely to need:",
      rows: [
        ["view <path>", "Open a board in the interface."],
        ["info <path> [--json]", "Summarize layers, objects and bounds."],
        ["dfm <path> --profile <id|file>", "Run the checks and print the report."],
        ["accept <path> --profile <id>", "Gate the board on DFM findings."],
        ["release <path> -o <dir|zip>", "Write the fabrication package with manifest, BOM, positions and assembly PDF."],
        ["export <path> -o <dir>", "Write Gerber, ODB++, IPC-2581, NC Drill or DXF."],
        ["panel <path> -o <dir>", "Array a board into a panel and write Gerber and Excellon."],
        ["stencil <path> [--expansion mm] [--thickness mm]", "Generate paste openings and write the stencil layers."],
        ["film <path>", "Apply etch and film compensation and write the board or report."],
        ["stackup <path>", "Build and validate the physical stackup."],
        ["diff <before> <after>", "Compare two revisions of a board."],
        ["netlist <path>", "Extract connectivity from copper geometry."],
        ["netlist-compare <board> <ipc356>", "Compare geometry nets against an IPC-D-356A netlist."],
        ["check-nets <path>", "Check connectivity and shorts with strict output options."],
        ["testpoints <path>", "List probe candidates and optionally write CSV, JSON or IPC-D-356A."],
        ["project share|read|recovery", "Make or read a password-protected copy; set or clear the recovery password."],
        ["library <path> [--collect]", "List or collect the project library; export and import library packages."],
        ["build <path> --recipe <file>", "Run automation steps from a JSON recipe."],
        ["batch <root> --recipe <file> [--jobs N]", "Run one recipe across a folder of boards in parallel."],
        ["assembly <path> -o <file.pdf>", "Draw the assembly PDF with the frame, parts and notes."],
        ["bom <path> [-o file.csv]", "Write the bill of materials."],
        ["positions <path> [-o file.csv]", "Write pick-and-place positions."],
        ["export-3d <path> -o <file>", "Extrude the board as OBJ or STL."],
        ["schema [kind]", "Print the JSON schema for reports and automation."],
      ],
    },
    more: {
      eyebrow: "Further reading",
      title: "Guides in the repository.",
      links: [
        ["README", "Requirements, build, run and the repository layout."],
        ["DFM guide (English)", "A practical guide to the checks and the profile fields."],
        ["DFM guide (Russian)", "The same guide in Russian."],
        ["Etch & film", "Etch growth, film scale, supported shapes and warnings."],
        ["Netlist and IPC-D-356", "Connectivity from copper, IPC-D-356A import and comparison, test points."],
        ["Panelization", "Panel specification, rails, tabs, V-cut, mouse bites and fiducials."],
        ["Stencil", "Paste openings, area and aspect ratios, recipes, frames and export."],
        ["Updates and privacy", "The opt-in update helper, its cache and network boundary."],
        ["Automation", "JSON recipes for headless builds."],
        ["Libraries", "Apertures, footprints, symbols, stencil recipes and library packages."],
        ["Linux packages", "tar.gz, Debian, RPM, Arch/AUR, AppImage, Flatpak and runtime requirements."],
        ["macOS package", "Apple Silicon bundle, Metal, Gatekeeper and state paths."],
        ["Project files", "Encrypted .etchio v7 containers, installation keys, sharing and recovery."],
        ["Format notes", "Gerber, Excellon, ODB++, IPC-2581, DXF, IPC-D-356 and the project archive."],
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Questions people ask before trying it.",
      lede: "Short answers about formats, offline work, platforms, the license and the scope of the current release.",
      items: [
        ["What is Etcharion?", "Etcharion is local open-source CAM/DFM software for PCB fabrication. It imports Gerber, Excellon, ODB++, IPC-2581, DXF, IPC-D-356A and .etchio projects, edits geometry, runs DFM checks, compensates etch and film, panelizes boards, prepares stencils and checks netlists."],
        ["Which file formats does it read and write?", "Gerber RS-274X/X2/X3, Excellon drill and routed data, ODB++ job directories, ZIP and .tgz, IPC-2581 XML, DXF, IPC-D-356A netlists and .etchio v6/v7 projects. It writes Gerber, NC drill, ODB++, IPC-2581, R12 DXF, assembly PDF, BOM and positions CSV, OBJ/STL solids and JSON or Markdown reports."],
        ["Does it work offline?", "Yes. Boards, projects and checks stay on your machine; there is no account, server or telemetry. An optional update-check helper is off by default and only checks the GitHub releases list when enabled."],
        ["Which operating systems are supported?", "Linux x86_64 (tar.gz, .deb, RPM, Arch/AUR, AppImage, Flatpak), Windows 10/11 x64 and macOS 12+ on Apple Silicon. Linux needs a Vulkan 1.2 driver; Windows uses Vulkan or DX12; macOS uses Metal."],
        ["Is it free software?", "Yes. Etcharion is released under GPL-3.0-or-later with no paid tier. The Etcharion name and logo are covered by a separate trademark policy."],
        ["Can it check a board against a fabricator profile?", "Yes. Build a rigid, flex, rigid-flex or HDI profile from a published capability table or a blank form, run 30+ rules over copper, drill, mask, paste, silkscreen, assembly, stackup and panel features, waive findings with reasons and gate release on the result."],
        ["How does it relate to KiCad or a full CAM suite?", "KiCad is a schematic and PCB design tool; Etcharion picks up fabrication data after design and prepares it for production. It is not a full CAM350-class NC, thieving or HDI suite yet; the Docs page lists the current limits."],
        ["Can I use it from scripts or CI?", "Yes. The headless CLI covers DFM, accept and release gates, export, panel, stencil, film compensation, stackup, netlist checks, test points, diff, JSON recipes and parallel batch runs, with JSON schemas for reports."],
      ],
    },
    trouble: {
      title: "If no window appears",
      body:
        "Read the startup log first. It names the requested backend (Vulkan, DX12 or Metal), every GPU adapter the program saw and the full error. If the file does not exist, the process died before main; on Windows that is usually the loader, not the interface.",
      linux: "Linux and macOS: ~/.local/state/etcharion/startup.log",
      windows: "Windows: %LOCALAPPDATA%\\etcharion\\startup.log",
    },
  },


  legal: {
    eyebrow: "Legal",
    title: "License and third-party notices.",
    lede:
      "Etcharion is GPL-3.0-or-later. The name and logo have their own policy; the bundled fonts, icons and artwork are listed below.",
  },
  license: {
    eyebrow: "Legal",
    title: "Free software, with a trademark policy.",
    lede:
      "Etcharion is released under the GNU General Public License, version 3 or later. The license covers the code and the artwork; the name and logo are covered separately.",
    summaryTitle: "In short",
    summary: [
      "You may use, study, modify and redistribute the program under GPL-3.0-or-later.",
      "If you distribute a modified build, the GPL applies to that build as well.",
      "There is no warranty, to the extent permitted by law.",
      "The source is public; the corresponding source for a binary is the repository at the commit named in its package.",
    ],
    siteLabel: "Site",
    programLabel: "Program",
    fullSummary: "GNU General Public License, version 3",
    fullEyebrow: "License",
    fullTitle: "The full license",
    fullNote: "The authoritative text is reproduced in full; only the line wrapping follows this page.",
    trademarkTitle: "Name and logo",
    trademarkBody:
      "The copyright license does not grant the trademark right to use the Etcharion name or logo as a badge of origin. Forks are welcome, but they must rename the product, replace the logo and application icon, and change the application identifier. The full policy is in TRADEMARK.md.",
    trademarkLink: "Read the trademark policy",
    thirdPartyTitle: "Third-party components",
    thirdPartyBody:
      "Bundled fonts, icons and the logo carry their own licenses and copyright. THIRD-PARTY.md lists every component and reproduces the non-GPL terms.",
    thirdPartyLink: "Read the third-party notices",
    siteEyebrow: "This site",
    siteHeading: "Static, local, no account.",
    siteBody:
      "The site is static: no cookies, no analytics, no account. The screenshots are live captures of the CM5 Minima board from KiCad demos. The site source is separate from the program source.",
    siteLink: "Site repository",
    programLink: "Program repository",
  },
  thirdParty: {
    eyebrow: "Third party",
    title: "Third-party notices",
    lede:
      "Every bundled font, icon and logo with its license and copyright. The non-GPL terms are reproduced in full.",
    note:
      "The notices below are reproduced from THIRD-PARTY.md in the public repository. The document is authoritative in English.",
    back: "Back to the license",
  },
  support: {
    eyebrow: "Support",
    title: "Keep the project moving.",
    lede:
      "Etcharion is maintained by one author. The program is free software with no paid tier; support helps cover development time and the hardware used to test it.",
    whyNo: "01 / Why",
    whyTitle: "Free software, funded by people.",
    whyBody: [
      "The program is GPL-3.0-or-later. There is no account, no telemetry and no feature held back for a paid build.",
      "Support is voluntary. It pays for the hours behind the viewer, the checks, the panel and the stencil tools, and for the machines they run on.",
    ],
    waysNo: "02 / Ways to help",
    waysTitle: "Two official ways to support.",
    waysLede: "Use whichever is easier; the same links live in the app's About window.",
    boosty: {
      title: "Boosty",
      body: "Monthly subscription for ongoing development and releases.",
    },
    dalink: {
      title: "DaLink",
      body: "One-off donation for a single contribution.",
    },
    open: "Open",
    otherNo: "03 / Other ways",
    otherTitle: "No money? Still useful.",
    otherBody:
      "A reproducible bug report, a board that fails a check or a note about a fabricator profile is worth as much as a donation.",
    otherLink: "Open the issue tracker",
    note: "Support does not change the licence.",
  },
  notFound: {
    eyebrow: "404",
    title: "That page is not on the board.",
    body:
      "The link may be old, or the page may have moved with a stage. The home page and the documentation are the shortest way back.",
    home: "Go home",
    docs: "Open the documentation",
  },
};

export type Copy = typeof en;
