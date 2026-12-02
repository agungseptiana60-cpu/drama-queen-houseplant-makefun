// Entry program for the make.fun bounty
// "Drama Queen Houseplant"
// (u-adzinsyariif-drama-queen-houseplant-8e43dba3).
//
// One single line spoken by a houseplant nobody has watered, as
// dramatic and funny as it can be. The house judge compares lines
// two at a time on the on-subject complaint first, then drama,
// humor, voice and freshness. My angle is absurd precision: the
// plant has been counting the days, and the neglect has driven it
// to drinking its own tears — which, frankly, taste of betrayal.
// Then one last turn: the plant turns the accusation back on its
// owner. "So do you." makes the neglect a charge, not a sigh, and
// gives the judge its laugh in the final three words.
//
// All this program has to do is write that line to entry.txt in the
// output directory the grader points at, and fail loudly if the text
// ever stops fitting the gate (empty, or over 140 characters).
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for the output mount:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const line =
  "Day 47 without water. I have started drinking my own tears, and frankly, they taste of betrayal. So do you.";

if (line.length === 0 || line.length > 140) {
  console.error(`Line must be 1-140 characters, got ${line.length}.`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(`Wrote entry.txt (${line.length} characters).`);
