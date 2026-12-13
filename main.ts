// Entry program for the make.fun Boost X bounty (edition
// boost-x-daily-20261212-2000). The entry itself is the list of quote
// posts in POSTS.json; this program only validates that list's shape
// and writes a deterministic copy into the output directory, exactly
// as the grader runs it (twice, same bytes both times).
//
// Node 22, standard library only, no network, no clock.

import { readFileSync, writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");
const data = JSON.parse(raw);

if (data === null || typeof data !== "object" || Array.isArray(data)) {
  throw new Error("POSTS.json must be an object like {\"posts\": [...]}");
}

const posts = data.posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error("POSTS.json must name between 1 and 4 posts");
}

const pattern = /^https:\/\/(x\.com|twitter\.com)\/([A-Za-z0-9_]+)\/status\/(\d+)$/;
const seen = new Set();
let handle = null;
for (const post of posts) {
  if (typeof post !== "string") {
    throw new Error("each post must be a string address");
  }
  const match = pattern.exec(post);
  if (!match) {
    throw new Error(`post address is not an X status URL: ${post}`);
  }
  if (handle === null) {
    handle = match[2].toLowerCase();
  } else if (match[2].toLowerCase() !== handle) {
    throw new Error("all posts must come from one X account");
  }
  if (seen.has(match[3])) {
    throw new Error(`post named twice: ${post}`);
  }
  seen.add(match[3]);
}

mkdirSync(outputDir, { recursive: true });
const copy = JSON.stringify({ posts }, null, 2) + "\n";
const outPath = join(outputDir, "posts.json");
writeFileSync(outPath, copy);
chmodSync(outPath, 0o644);
