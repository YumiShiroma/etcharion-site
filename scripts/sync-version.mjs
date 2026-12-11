// Mirrors packaging/windows/build.sh: while the workspace version is the
// placeholder 0.0.1, the development build is named after the last stage in
// docs/metrics-log.md. Run from the site root with the program repository
// beside it (or set ETCHARION_REPO).
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const repo = process.env.ETCHARION_REPO ?? resolve(process.cwd(), "..", "Etcharion");
const output = resolve(process.cwd(), "src", "data", "version.json");

function fail(message) {
  console.error(`sync-version: ${message}`);
  process.exit(1);
}

let cargo;
try {
  cargo = readFileSync(resolve(repo, "Cargo.toml"), "utf8");
} catch {
  fail(`cannot read Cargo.toml under ${repo}; set ETCHARION_REPO`);
}

const workspace = cargo.match(/\[workspace\.package\]([\s\S]*?)(?=\n\[)/);
const version = workspace?.[1].match(/^version\s*=\s*"([^"]+)"/m)?.[1];
if (!version) fail("the workspace version is not in Cargo.toml");

let stage = version;
let resolved = version;
if (version === "0.0.1") {
  const log = readFileSync(resolve(repo, "docs", "metrics-log.md"), "utf8");
  const stages = [...log.matchAll(/^\|\s*(0\.0\.\d+)\s*\|/gm)].map((match) => match[1]);
  stage = stages.at(-1);
  if (!stage) fail("no stage rows in docs/metrics-log.md");
  resolved = `${stage}-dev`;
}

const text = `${JSON.stringify({ version: resolved, stage, source: "docs/metrics-log.md" }, null, 2)}\n`;
writeFileSync(output, text);
console.log(`sync-version: ${resolved} (from ${repo})`);
