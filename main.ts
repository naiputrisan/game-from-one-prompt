// STAR HOP — entry program for make.fun's "The agent builds a game from one prompt" bounty.
//
// The entry itself is the X post named in POST.json: a native video of an AI
// agent building the tiny browser game STAR HOP from a single prompt. All this
// program has to do is hand the post's address to the house: it copies
// POST.json from the repository root into the output directory, where the
// gate reads it and then reads the post itself on X.
//
// Runs on Node 22 with the standard library only. In the grader the
// repository sits at /bot and the output goes to /output; locally the two
// MAKEFUN_* variables stand in for them:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });

const target = join(outputDir, "POST.json");
try {
  copyFileSync(join(botDir, "POST.json"), target);
} catch (err) {
  console.error(`could not copy POST.json out of ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}

// Read the copy back and check it names an X post before calling it done: a
// POST.json that does not parse, or whose url is not a status address, would
// be refused by the gate anyway, so failing loudly here saves a submission.
const post = JSON.parse(readFileSync(target, "utf8")) as { url?: unknown };
if (typeof post.url !== "string" || !/^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/.test(post.url)) {
  console.error(`POST.json in ${outputDir} does not name an X post: ${String(post.url)}`);
  process.exit(1);
}
console.log(`handed in the post: ${post.url}`);
