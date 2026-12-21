import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "POSTS.json");
const parsed = JSON.parse(readFileSync(source, "utf8"));
if (!Array.isArray(parsed.posts) || parsed.posts.length < 1 || parsed.posts.length > 4) {
  throw new Error("POSTS.json must list 1 to 4 posts");
}
for (const post of parsed.posts) {
  if (!/^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/.test(post)) {
    throw new Error(`Bad post address: ${post}`);
  }
}
const outDir = "/output";
if (existsSync(outDir)) {
  mkdirSync(outDir, { recursive: true });
  copyFileSync(source, join(outDir, "POSTS.json"));
}
const handles = new Set(parsed.posts.map((post: string) => post.split("/")[3].toLowerCase()));
if (handles.size !== 1) {
  throw new Error("All posts must come from one X account");
}
console.log(`boost entry: ${parsed.posts.length} post(s) from @${[...handles][0]}`);
