// Your Fridge Light Saw Everything at 3 A.M.
// One deadpan line, spoken by the fridge light itself:
// a concrete leftover, a mumbled excuse, a breakfast scapegoat,
// and a final clause that refuses to be an alibi.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I saw you at 3 a.m. finish the cold lasagna corner, mumbling 'evening the edges' through cheese; blame the cat at breakfast; I held the light, not an alibi.";

const limit = 160;

if (line.length > limit) {
  throw new Error(`Line is ${line.length} characters; the limit is ${limit}.`);
}

if (line.includes("\n")) {
  throw new Error("The entry must be a single line.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");

console.log(line);
console.log(`(${line.length}/${limit} characters)`);
