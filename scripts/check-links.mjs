// Checks the built site: internal links and assets, anchors, and the basic
// accessibility contract (lang, title, h1, alt).
//
// External links are checked for a valid URL but not fetched: CI should not
// fail because GitHub is slow or a fabricator moved a page.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";

const root = resolve(process.cwd());
const dist = join(root, "dist");
const config = readFileSync(join(root, "astro.config.mjs"), "utf8");
const base = config.match(/base:\s*"([^"]*)"/)?.[1] ?? "";
const basePrefix = base.endsWith("/") ? base : `${base}/`;

function walk(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

function attrs(tag) {
  const out = {};
  for (const match of tag.matchAll(/([a-zA-Z:_-]+)\s*=\s*"([^"]*)"/g)) {
    out[match[1].toLowerCase()] = match[2];
  }
  return out;
}

function pageUrl(file) {
  const rel = relative(dist, file).split("\\").join("/");
  if (rel === "index.html") return basePrefix;
  if (rel.endsWith("/index.html")) return `${basePrefix}${rel.slice(0, -"index.html".length)}`;
  return `${basePrefix}${rel}`;
}

function resolveTarget(value, pagePath) {
  const url = new URL(value, `https://site.invalid${pagePath}`);
  return { path: decodeURIComponent(url.pathname), hash: url.hash.slice(1) };
}

function targetFile(path) {
  if (path === basePrefix || path === base) return join(dist, "index.html");
  if (!path.startsWith(basePrefix)) return null;
  const rel = path.slice(basePrefix.length);
  if (rel === "") return join(dist, "index.html");
  const candidates = [];
  if (rel.endsWith("/")) candidates.push(join(dist, rel, "index.html"));
  else {
    candidates.push(join(dist, rel));
    candidates.push(join(dist, rel, "index.html"));
    candidates.push(join(dist, `${rel}.html`));
  }
  for (const candidate of candidates) {
    try {
      if (statSync(candidate).isFile()) return candidate;
    } catch {}
  }
  return null;
}

function hasAnchor(file, hash) {
  if (!hash) return true;
  const html = readFileSync(file, "utf8");
  const id = new RegExp(`\\bid\\s*=\\s*"${hash.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"`);
  const name = new RegExp(`\\bname\\s*=\\s*"${hash.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"`);
  return id.test(html) || name.test(html);
}

function splitSrcset(value) {
  return value
    .split(",")
    .map((part) => part.trim().split(/\s+/)[0])
    .filter(Boolean);
}

if (!statSync(dist).isDirectory()) {
  console.error("check-links: dist/ is missing; run npm run build first");
  process.exit(1);
}

const pages = walk(dist).filter((file) => file.endsWith(".html"));
const problems = [];
const counts = { pages: pages.length, links: 0, assets: 0, external: 0 };

for (const page of pages) {
  const html = readFileSync(page, "utf8");
  const rel = relative(dist, page);
  const pagePath = pageUrl(page);

  const htmlTag = html.match(/<html\b[^>]*>/i)?.[0] ?? "";
  const lang = attrs(htmlTag).lang;
  if (!lang) problems.push(`${rel}: <html> has no lang`);
  if (!/<title>\s*\S[\s\S]*?<\/title>/i.test(html)) problems.push(`${rel}: no <title>`);
  if (!/<h1\b[^>]*>/i.test(html)) problems.push(`${rel}: no <h1>`);

  for (const match of html.matchAll(/<(a|link|script|img|source|video)\b[^>]*>/gi)) {
    const tag = match[0];
    const name = match[1].toLowerCase();
    const attributes = attrs(tag);

    if (name === "img" && !("alt" in attributes)) {
      problems.push(`${rel}: <img> without alt (${attributes.src ?? "no src"})`);
    }

    const values = [];
    if ((name === "a" || name === "link") && attributes.href) values.push(["href", attributes.href]);
    if ((name === "script" || name === "img" || name === "source" || name === "video") && attributes.src)
      values.push(["src", attributes.src]);
    if (name === "video" && attributes.poster) values.push(["poster", attributes.poster]);
    if ((name === "img" || name === "source") && attributes.srcset)
      values.push(...splitSrcset(attributes.srcset).map((value) => ["srcset", value]));

    for (const [kind, value] of values) {
      if (!value || value.startsWith("data:") || value.startsWith("mailto:") || value.startsWith("tel:")) continue;
      if (value.startsWith("//") || /^https?:/i.test(value)) {
        try {
          new URL(value);
          counts.external += 1;
        } catch {
          problems.push(`${rel}: malformed external URL ${value}`);
        }
        continue;
      }
      if (value.startsWith("#")) {
        counts.links += 1;
        if (!hasAnchor(page, value.slice(1))) problems.push(`${rel}: missing anchor ${value}`);
        continue;
      }

      counts[kind === "href" ? "links" : "assets"] += 1;
      const { path, hash } = resolveTarget(value, pagePath);
      const file = targetFile(path);
      if (!file) {
        problems.push(`${rel}: ${kind} "${value}" -> ${path} is not in dist`);
        continue;
      }
      if (hash && !hasAnchor(file, hash)) {
        problems.push(`${rel}: ${kind} "${value}" -> ${relative(dist, file)} has no #${hash}`);
      }
    }
  }
}

if (problems.length) {
  console.error(`check-links: ${problems.length} problem(s)`);
  for (const problem of problems) console.error(`  ${problem}`);
  process.exit(1);
}

console.log(
  `check-links: ${counts.pages} pages, ${counts.links} internal links, ${counts.assets} assets, ${counts.external} external links — ok`,
);
