// Checks the palette tokens from src/styles/global.css against the AA contrast
// ratios. It reads the same variables the pages use, so a token change cannot
// pass here while failing on the page.
import { readFileSync } from "node:fs";

const css = readFileSync("src/styles/global.css", "utf8");

function block(theme) {
  const pattern =
    theme === "dark"
      ? /:root,\s*\[data-theme="dark"\]\s*\{([\s\S]*?)\}/
      : new RegExp(`\\[data-theme="${theme}"\\]\\s*\\{([\\s\\S]*?)\\}`);
  const match = css.match(pattern);
  if (!match) throw new Error(`no CSS block for ${theme}`);
  return match[1];
}

function tokens(body) {
  const out = {};
  for (const match of body.matchAll(/--([a-z0-9-]+)\s*:\s*([^;]+);/g)) {
    out[match[1]] = match[2].trim();
  }
  return out;
}

function rgb(value) {
  const hex = value.match(/^#([0-9a-f]{6})$/i);
  if (!hex) throw new Error(`not a 6-digit hex colour: ${value}`);
  const n = parseInt(hex[1], 16);
  return [(n >> 16) & 0xff, (n >> 8) & 0xff, n & 0xff];
}

function linear(channel) {
  const c = channel / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

function luminance(colour) {
  const [r, g, b] = rgb(colour).map(linear);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a, b) {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

const themes = {
  dark: tokens(block("dark")),
  midnight: tokens(block("midnight")),
  light: tokens(block("light")),
};

const textPairs = [
  ["text", "bg"],
  ["text", "panel"],
  ["text", "field"],
  ["text", "row-alt"],
  ["text", "hover"],
  ["text", "press"],
  ["text-2", "bg"],
  ["text-2", "panel"],
  ["text-2", "field"],
  ["text-2", "row-alt"],
  ["text-2", "hover"],
  ["text-2", "press"],
  ["text-3", "bg"],
  ["text-3", "panel"],
  ["text-3", "field"],
  ["accent", "bg"],
  ["accent", "panel"],
  ["accent", "field"],
  ["accent-strong", "accent-soft"],
  ["accent-ink", "accent"],
  ["ok", "panel"],
  ["warn", "panel"],
  ["danger", "panel"],
  ["info", "panel"],
];

// Non-text pairs that carry state: the focus ring and the primary button.
// Decorative borders are not a state indicator, so they are not checked.
const uiPairs = [
  ["accent", "bg"],
  ["accent", "panel"],
];

let failures = 0;
for (const [theme, palette] of Object.entries(themes)) {
  for (const [ink, surface] of textPairs) {
    if (!palette[ink]) throw new Error(`${theme}: missing --${ink}`);
    if (!palette[surface]) throw new Error(`${theme}: missing --${surface}`);
    const ratio = contrast(palette[ink], palette[surface]);
    const ok = ratio >= 4.5;
    if (!ok) {
      failures += 1;
      console.error(
        `${theme}: ${ink} on ${surface} = ${ratio.toFixed(2)} (needs 4.5)`,
      );
    }
  }

  for (const [ink, surface] of uiPairs) {
    const ratio = contrast(palette[ink], palette[surface]);
    const ok = ratio >= 3;
    if (!ok) {
      failures += 1;
      console.error(
        `${theme}: UI ${ink} on ${surface} = ${ratio.toFixed(2)} (needs 3.0)`,
      );
    }
  }
}

if (failures) {
  console.error(`check-contrast: ${failures} pair(s) below AA`);
  process.exit(1);
}

console.log(`check-contrast: ${Object.keys(themes).length} themes meet AA`);
