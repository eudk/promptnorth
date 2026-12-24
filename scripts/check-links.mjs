#!/usr/bin/env node
// Checks every link in the repo's Markdown files.
//
//   node scripts/check-links.mjs            check everything
//   node scripts/check-links.mjs --offline  only relative links and #anchors
//   node scripts/check-links.mjs --json     also write link-report.json
//
// Exit code is 1 when a link is definitely broken (404, 410, DNS failure),
// when a relative link points at a file that does not exist, or when a
// #anchor does not match any heading in the file it points at.
// Sites that refuse automated requests (401, 403, 429) are listed as
// "blocked": open those in a browser to confirm them.

import { readdir, readFile, writeFile, access } from "node:fs/promises";
import { join, dirname, resolve, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const CONCURRENCY = 8;
const TIMEOUT_MS = 25_000;
const SKIP_DIRS = new Set([".git", "node_modules"]);
const SKIP_HOSTS = new Set(["img.shields.io", "awesome.re", "licensebuttons.net"]);
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";

async function markdownFiles(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await markdownFiles(full)));
    else if (entry.name.toLowerCase().endsWith(".md")) out.push(full);
  }
  return out;
}

function extractLinks(text) {
  const links = new Set();
  // Fenced code blocks hold example prompts, not links.
  const prose = text.replace(/```[\s\S]*?```/g, "");
  for (const m of prose.matchAll(/\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g)) links.add(m[1]);
  for (const m of prose.matchAll(/(?:src|href)="([^"]+)"/g)) links.add(m[1]);
  return [...links];
}

// GitHub-style heading anchors: lower-case, drop punctuation and emoji,
// spaces become hyphens, repeated headings get -1, -2, ...
function headingAnchors(text) {
  const seen = new Map();
  const anchors = new Set();
  const prose = text.replace(/```[\s\S]*?```/g, "");
  for (const m of prose.matchAll(/^#{1,6}\s+(.+?)\s*$/gm)) {
    const plain = m[1].replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[`*]/g, "");
    let slug = plain.toLowerCase().replace(/[^\p{L}\p{M}\p{N}\p{Pc}\s-]/gu, "").replace(/\s/g, "-");
    const n = seen.get(slug) || 0;
    seen.set(slug, n + 1);
    anchors.add(n ? `${slug}-${n}` : slug);
  }
  return anchors;
}

async function checkUrl(url) {
  const attempt = async (method) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const res = await fetch(url, {
        method,
        redirect: "follow",
        signal: controller.signal,
        headers: { "user-agent": UA, accept: "text/html,application/xhtml+xml,*/*;q=0.8", "accept-language": "en" },
      });
      return { status: res.status, finalUrl: res.url };
    } finally {
      clearTimeout(timer);
    }
  };
  try {
    return await attempt("GET");
  } catch (err) {
    // One retry: transient resets are common when checking hundreds of hosts.
    try {
      await new Promise((r) => setTimeout(r, 1500));
      return await attempt("GET");
    } catch (err2) {
      return { status: 0, error: err2.cause?.code || err2.name || String(err2) };
    }
  }
}

function classify(result) {
  const s = result.status;
  if (s >= 200 && s < 400) return "ok";
  if (s === 404 || s === 410) return "broken";
  if (s === 0 && /ENOTFOUND|EAI_AGAIN/.test(result.error || "")) return "broken";
  return "blocked";
}

async function pool(items, worker) {
  const results = new Array(items.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: CONCURRENCY }, async () => {
      while (next < items.length) {
        const i = next++;
        results[i] = await worker(items[i]);
      }
    }),
  );
  return results;
}

const files = await markdownFiles(ROOT);
const external = new Map(); // url -> [files]
const brokenLocal = [];

const anchorCache = new Map();
const anchorsFor = async (path) => {
  if (!anchorCache.has(path)) anchorCache.set(path, headingAnchors(await readFile(path, "utf8")));
  return anchorCache.get(path);
};

for (const file of files) {
  const rel = relative(ROOT, file).replaceAll("\\", "/");
  for (const link of extractLinks(await readFile(file, "utf8"))) {
    if (link.startsWith("mailto:")) continue;
    if (/^https?:\/\//.test(link)) {
      let host;
      try {
        host = new URL(link).host;
      } catch {
        brokenLocal.push({ url: link, files: [rel], error: "malformed URL" });
        continue;
      }
      if (SKIP_HOSTS.has(host)) continue;
      if (!external.has(link)) external.set(link, []);
      external.get(link).push(rel);
    } else {
      const [path, anchor] = link.split("#");
      let target;
      try {
        target = path ? resolve(dirname(file), decodeURIComponent(path)) : file;
      } catch {
        brokenLocal.push({ url: link, files: [rel], error: "malformed path" });
        continue;
      }
      try {
        await access(target);
        if (anchor && target.toLowerCase().endsWith(".md") && !(await anchorsFor(target)).has(anchor)) {
          brokenLocal.push({ url: link, files: [rel], error: "no such heading" });
        }
      } catch {
        brokenLocal.push({ url: link, files: [rel] });
      }
    }
  }
}

// --offline checks only relative links and anchors, which takes a second.
const urls = process.argv.includes("--offline") ? [] : [...external.keys()].sort();
console.log(`Checking ${urls.length} external links in ${files.length} Markdown files...\n`);

let done = 0;
const results = await pool(urls, async (url) => {
  const result = await checkUrl(url);
  done++;
  if (done % 25 === 0) console.log(`  ${done}/${urls.length}`);
  return { url, ...result, kind: classify(result), files: external.get(url) };
});

const by = (kind) => results.filter((r) => r.kind === kind);
const print = (title, list) => {
  if (!list.length) return;
  console.log(`\n${title} (${list.length})`);
  for (const r of list) console.log(`  [${r.status || r.error || "missing"}] ${r.url}\n      in ${r.files.join(", ")}`);
};

print("BROKEN", by("broken"));
print("BROKEN LOCAL LINKS AND ANCHORS", brokenLocal);
print("BLOCKED OR UNCERTAIN (check by hand)", by("blocked"));
console.log(
  `\n${by("ok").length} ok, ${by("broken").length + brokenLocal.length} broken, ${by("blocked").length} blocked or uncertain.`,
);

if (process.argv.includes("--json")) {
  await writeFile(join(ROOT, "link-report.json"), JSON.stringify({ results, brokenLocal }, null, 2));
  console.log("Wrote link-report.json");
}

process.exit(by("broken").length + brokenLocal.length ? 1 : 0);
