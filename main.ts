// The Dinner Table Argument Line — entry program.
//
// Writes one sentence (a real unpopular food opinion, sharp enough to
// start an argument at a dinner table) to entry.txt in the output
// directory the grader provides. Node standard library only, no
// network, no shell, no environment secrets: the line is a constant
// baked into this file, so every run produces byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One concrete image (ice cubes in a wine glass), one specific number
// (four cubes), deadpan delivery, and the twist in the last word.
const LINE =
  "I put four ice cubes in my red wine because a warm glass is a punishment, not a pairing.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
