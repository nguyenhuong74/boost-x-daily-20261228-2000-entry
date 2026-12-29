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

console.log("Four rinsurii quote links delivered for scoring.");
