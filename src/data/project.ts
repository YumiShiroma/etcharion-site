import version from "./version.json";

// The public repository named by the program's About window and packaging
// script. The site lives in its own repository; both are linked separately.
export const project = {
  name: "Etcharion",
  tagline: "Open-source CAM/DFM workstation for PCB fabrication",
  version: version.version,
  stage: version.stage,
  repo: "https://github.com/YumiShiroma/Etcharion",
  siteRepo: "https://github.com/YumiShiroma/etcharion-site",
  issues: "https://github.com/YumiShiroma/Etcharion/issues",
  releases: "https://github.com/YumiShiroma/Etcharion/releases",
  license: "GPL-3.0-or-later",
  sampleBoard: "sample_pcb_for_figcraft",
  sourceCommit: "3402beba",
  support: {
    boosty: "https://boosty.to/etcharion",
    dalink: "https://dalink.to/etcharion",
  },
} as const;
