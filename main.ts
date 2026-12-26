// boostx-1225 entry checker.
//
// Reads POSTS.json, verifies that it lists exactly four distinct
// @ibx1112599 status URLs, and copies the file unchanged into the
// output directory. Standard library only; no network access.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const EXPECTED_COUNT = 4;
const STATUS_URL = /^https:\/\/x\.com\/ibx1112599\/status\/\d+$/;

function fail(reason: string): never {
  console.error(`boostx-1225: invalid POSTS.json: ${reason}`);
  process.exit(1);
}

// The input lives next to this script, unless MAKEFUN_BOT_DIR points
// at another directory that holds a POSTS.json to check instead.
const scriptDir = dirname(fileURLToPath(import.meta.url));
const inputDir = process.env.MAKEFUN_BOT_DIR ?? scriptDir;
const inputPath = join(inputDir, "POSTS.json");

// Keep the raw bytes: the output must be a verbatim copy, so nothing
// is re-serialized after validation.
let raw: Buffer;
try {
  raw = readFileSync(inputPath);
} catch {
  fail(`cannot read ${inputPath}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString("utf8"));
} catch {
  fail("file is not valid JSON");
}

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  fail("top level must be a JSON object");
}

const keys = Object.keys(parsed);
if (keys.length !== 1 || keys[0] !== "posts") {
  fail(`expected only the "posts" key, found: ${keys.join(", ") || "(none)"}`);
}

const posts = (parsed as { posts: unknown }).posts;
if (!Array.isArray(posts)) {
  fail('"posts" must be an array');
}
if (posts.length !== EXPECTED_COUNT) {
  fail(`expected ${EXPECTED_COUNT} posts, found ${posts.length}`);
}

posts.forEach((entry, index) => {
  if (typeof entry !== "string" || !STATUS_URL.test(entry)) {
    fail(
      `posts[${index}] is not an @ibx1112599 status URL: ` +
        JSON.stringify(entry),
    );
  }
});

const seen = new Set<string>();
for (const entry of posts as string[]) {
  if (seen.has(entry)) {
    fail(`duplicate post URL: ${entry}`);
  }
  seen.add(entry);
}

// Validation passed, so the raw bytes can go out as-is. The output
// directory may not exist yet (local runs, fresh containers), hence
// the recursive mkdir before writing.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "POSTS.json");
writeFileSync(outputPath, raw);

console.log(
  `boostx-1225: validated ${posts.length} quote posts, ` +
    `copied POSTS.json to ${outputPath}`,
);
