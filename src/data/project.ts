import version from "./version.json";

const releaseTag = `v${version.version}`;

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
  releaseUrl: `https://github.com/YumiShiroma/Etcharion/releases/tag/${releaseTag}`,
  releaseDownload: (file: string) =>
    `https://github.com/YumiShiroma/Etcharion/releases/download/${releaseTag}/${file}`,
  license: "GPL-3.0-or-later",
  sampleBoard: "cm5_minima",
  sourceCommit: "2f88f5c0",
  support: {
    boosty: "https://boosty.to/etcharion",
    dalink: "https://dalink.to/etcharion",
  },
} as const;
