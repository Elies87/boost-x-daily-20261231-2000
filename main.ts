// Boost X entry: validate POSTS.json and copy it to the output folder.
// Rules: 1-4 X status URLs, all from one account, all distinct.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "POSTS.json"), "utf8");
const data = JSON.parse(raw);
const posts: unknown = data?.posts;

if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error("POSTS.json must list 1-4 post URLs");
}

const pattern = /^https:\/\/x\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d{5,25})$/;
const accounts = new Set<string>();
const ids = new Set<string>();
const seen = new Set<string>();
for (const post of posts) {
  if (typeof post !== "string" || post !== post.trim()) {
    throw new Error(`post URL must be a clean string: ${String(post)}`);
  }
  if (seen.has(post)) throw new Error(`duplicate post URL: ${post}`);
  seen.add(post);
  const match = post.match(pattern);
  if (!match) {
    throw new Error(`not a bare X status URL (no query or trailing path): ${post}`);
  }
  accounts.add(match[1].toLowerCase());
  ids.add(match[2]);
}
if (accounts.size !== 1) {
  throw new Error(`all posts must be from one account, found: ${[...accounts].join(", ")}`);
}
if (ids.size !== posts.length) throw new Error("posts must be distinct status ids");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), JSON.stringify({ posts }, null, 2) + "\n");
const account = [...accounts][0];
const summary = [
  `Boost X entry by @${account}`,
  `${posts.length} quote post(s), each liking and quoting a @makefunai pool post:`,
  ...posts.map((post, i) => `${i + 1}. ${post}`),
  "",
].join("\n");
writeFileSync(join(outDir, "entry.txt"), summary);
console.log(`boost-x: ${posts.length} post(s) from @${account} written to output/POSTS.json and output/entry.txt`);
