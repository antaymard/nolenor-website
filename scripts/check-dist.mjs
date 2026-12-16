// Smoke test on the built site (dist/): every expected page exists, and every
// internal link, image and script points to a file that was built.
// Run after `npm run build`: `npm run test:dist`.
import { readdir, readFile, stat } from "node:fs/promises";
import { join, extname } from "node:path";

const DIST = new URL("../dist/", import.meta.url).pathname;

const EXPECTED_PAGES = [
  "index.html",
  "404.html",
  "robots.txt",
  "sitemap-index.xml",
  ...["", "fr/"].flatMap((p) =>
    ["", "developers/", "help/", "manifesto/", "privacy/", "terms/", "use-cases/"].map(
      (page) => `${p}${page}index.html`,
    ),
  ),
];

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else out.push(full);
  }
  return out;
}

async function exists(path) {
  try {
    await stat(path);
    return true;
  } catch {
    return false;
  }
}

// Resolve a site path the way the static assets server does.
async function resolves(urlPath) {
  const clean = decodeURIComponent(urlPath.split(/[?#]/)[0]);
  if (clean === "" || clean === "/") return exists(join(DIST, "index.html"));
  const base = join(DIST, clean);
  if (clean.endsWith("/")) return exists(join(base, "index.html"));
  return (
    (await exists(base)) ||
    (await exists(`${base}.html`)) ||
    (await exists(join(base, "index.html")))
  );
}

const errors = [];

for (const page of EXPECTED_PAGES) {
  if (!(await exists(join(DIST, page)))) errors.push(`Missing page: ${page}`);
}

const files = (await walk(DIST)).filter((f) => extname(f) === ".html");
const ATTR = /\b(?:href|src)\s*=\s*"([^"]+)"/g;
const SRCSET = /\bsrcset\s*=\s*"([^"]+)"/g;
let checked = 0;

for (const file of files) {
  const html = await readFile(file, "utf8");
  const refs = [...html.matchAll(ATTR)].map((m) => m[1]);
  for (const m of html.matchAll(SRCSET)) {
    refs.push(...m[1].split(",").map((s) => s.trim().split(/\s+/)[0]));
  }
  for (const ref of refs) {
    if (!ref.startsWith("/") || ref.startsWith("//")) continue; // external, relative, anchors, mailto…
    checked++;
    if (!(await resolves(ref))) {
      errors.push(`${file.slice(DIST.length)} → broken internal link ${ref}`);
    }
  }
}

if (errors.length) {
  console.error(`✗ ${errors.length} problem(s) in dist/:\n  ${[...new Set(errors)].join("\n  ")}`);
  process.exit(1);
}
console.log(`✓ ${EXPECTED_PAGES.length} expected pages present, ${checked} internal links OK across ${files.length} HTML files.`);
