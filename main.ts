// One Line to Your Younger Self — make.fun bounty
// u-boothlord-one-line-to-your-younger-self-22e97f76
//
// Writes the single line I would send my younger self to
// $MAKEFUN_OUTPUT_DIR/entry.txt. The output is fully deterministic:
// a fixed string constant, no randomness, no timestamps, nothing read
// from the environment except the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Don't throw away the print that failed at 2 a.m. — it is the first honest thing you ever made, and the one that taught you everything that mattered.";

if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-200 non-whitespace characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
