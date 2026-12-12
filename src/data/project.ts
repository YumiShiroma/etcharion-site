import version from "./version.json";

// The public repository named by the program's About window and packaging
// script. The site lives in its own repository; both are linked separately.
export const project = {
  name: "Etcharion",
  tagline: "Open-source CAM/DFM workstation for PCB fabrication",
  version: version.version,
  stage: version.stage,
  repo: "https://github.com/yumi_shiroma/etcharion",
  siteRepo: "https://github.com/yumi_shiroma/etcharion-site",
  issues: "https://github.com/yumi_shiroma/etcharion/issues",
  releases: "https://github.com/yumi_shiroma/etcharion/releases",
  license: "GPL-3.0-or-later",
  sampleBoard: "sample_pcb_for_figcraft",
  sourceCommit: "ed24d7f1",
  support: {
    // Fill these when the accounts are ready.
    boosty: "",
    donationAlerts: "",
  },
} as const;
