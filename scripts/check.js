// Checks the built site in _site: internal links, files, anchors and house style.
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";

const root = "_site";
// Set on the github.io preview, where every address starts with /estra/.
const prefix = process.env.PATH_PREFIX || "/";
const files = readdirSync(root, { recursive: true }).filter(f => f.endsWith(".html"));
const errors = [];

// Wording that should never reach a published page.
const banned = [
  [/\b[0-9]E 0\d+T\b/, "date with a leading zero (write 1E 100T)"],
  [/\bArcs?\b|\bSectors?\b/, "retired time unit"],
  [/\b(Xanthian|Xanthan|Ghoragrod|Taliya)\b/, "old spelling"],
  [/draft vector|await(s|ing)? approval|delivered separately/i, "working note"],
];

const target = path => {
  const p = join(root, decodeURIComponent(path.startsWith(prefix) ? path.slice(prefix.length) : path));
  return existsSync(p) && statSync(p).isDirectory() ? join(p, "index.html") : p;
};

for (const file of files) {
  const html = readFileSync(join(root, file), "utf8");
  const text = html.replace(/<[^>]+>/g, " ");
  for (const [pattern, why] of banned) {
    const hit = text.match(pattern);
    if (hit) errors.push(`${file}: ${why}: "${hit[0]}"`);
  }
  const srcsets = [...html.matchAll(/srcset="([^"]*)"/g)].flatMap(([, set]) => set.split(",").map(s => ["", s.trim().split(" ")[0]]));
  for (const [, url] of [...html.matchAll(/(?:href|src)="([^"]*)"/g), ...srcsets]) {
    if (/^(https?:|mailto:)/.test(url)) continue;
    if (!url) {
      errors.push(`${file}: empty link or image address`);
      continue;
    }
    const [path, hash] = url.split("#");
    const dest = path ? target(path) : join(root, file);
    if (!existsSync(dest)) errors.push(`${file}: missing ${url}`);
    else if (hash && !readFileSync(dest, "utf8").includes(`id="${hash}"`)) errors.push(`${file}: no #${hash} on ${path || "this page"}`);
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`${files.length} pages checked, no problems found.`);
