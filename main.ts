// Boost-x round 20261228-2000 entry runner: the four verified
// @rinsurii quote links live beside this script in POSTS.json, and
// the grading harness reads them from its output folder, so copy
// the file over exactly as verified, order included.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// A fresh grading run may not have created the destination yet.
mkdirSync(targetDir, { recursive: true });
copyFileSync(join(sourceDir, "POSTS.json"), join(targetDir, "POSTS.json"));

// Report how many links went over, so a short list is visible in
// the run log instead of silently scoring fewer posts.
const delivered = JSON.parse(
  (await import("node:fs")).readFileSync(join(targetDir, "POSTS.json"), "utf8"),
) as { posts: string[] };
console.log(`Delivered ${delivered.posts.length} rinsurii quote links for scoring.`);
