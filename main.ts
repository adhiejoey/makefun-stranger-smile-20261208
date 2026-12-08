// One sentence that makes a stranger smile.
// Writes exactly one sentence (max 280 chars, no links, no wallet
// addresses) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Runs on Node 22+ with no dependencies: `node main.ts`.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "You held the elevator for me like I was someone worth waiting for, and I've been walking a little taller ever since — thank you, stranger, you fixed a day you never knew was broken.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
