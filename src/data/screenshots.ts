export type ScreenshotId =
  | "cam"
  | "dfm"
  | "panel"
  | "stencil"
  | "export"
  | "help"
  | "reports"
  | "apertures";

export interface Screenshot {
  id: ScreenshotId;
  file: string;
  width: number;
  height: number;
}

export const screenshots: Screenshot[] = [
  { id: "cam", file: "cam-overview", width: 1600, height: 900 },
  { id: "dfm", file: "dfm-report", width: 1600, height: 900 },
  { id: "panel", file: "panel-2x2", width: 1600, height: 900 },
  { id: "stencil", file: "stencil", width: 1600, height: 900 },
  { id: "export", file: "export", width: 1600, height: 900 },
  { id: "help", file: "help", width: 1600, height: 900 },
  { id: "reports", file: "reports", width: 1600, height: 900 },
  { id: "apertures", file: "apertures", width: 1600, height: 900 },
];
