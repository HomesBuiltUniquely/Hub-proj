import fs from "node:fs";
import path from "node:path";

const ROOT = path.join(import.meta.dirname, "..");
const TARGETS = [
  path.join(ROOT, "src/app/new"),
  path.join(ROOT, "src/new-site"),
  path.join(ROOT, "content/new-site"),
];

const SKIP_PREFIXES = ["/assets/", "/uploads/", "/admin", "/api/", "/.well-known/", "/new/"];

function prefixUrl(url) {
  if (!url.startsWith("/")) return url;
  if (SKIP_PREFIXES.some((prefix) => url === prefix || url.startsWith(prefix))) return url;
  if (url === "/" || url.startsWith("/#")) return `/new/home1/${url.slice(1)}`;
  return `/new${url}`;
}

function rewrite(content) {
  let next = content
    .replaceAll("@/components/", "@/new-site/components/")
    .replaceAll("@/lib/", "@/new-site/lib/")
    .replaceAll("content/settings", "content/new-site/settings")
    .replaceAll("content/blog", "content/new-site/blog");

  next = next.replace(/(href|action)=["']([^"']+)["']/g, (full, attr, url) => {
    const rewritten = prefixUrl(url);
    return rewritten === url ? full : `${attr}="${rewritten}"`;
  });
  next = next.replace(/("canonical":\s*")([^"]+)/g, (full, lead, url) => {
    const rewritten = prefixUrl(url);
    return rewritten === url ? full : `${lead}${rewritten}`;
  });
  next = next.replace(/("url":\s*")(\/[^"]+)/g, (full, lead, url) => {
    const rewritten = prefixUrl(url);
    return rewritten === url ? full : `${lead}${rewritten}`;
  });
  next = next.replace(/("href":\s*")(\/[^"]+)/g, (full, lead, url) => {
    const rewritten = prefixUrl(url);
    return rewritten === url ? full : `${lead}${rewritten}`;
  });
  return next;
}

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
      continue;
    }
    if (!/\.(tsx|ts|js|json|md)$/.test(entry.name)) continue;
    const before = fs.readFileSync(full, "utf8");
    const after = rewrite(before);
    if (after !== before) fs.writeFileSync(full, after);
  }
}

for (const dir of TARGETS) walk(dir);
console.log("Rewrote /new paths and import aliases");
