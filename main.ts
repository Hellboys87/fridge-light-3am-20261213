// The fridge light has seen everything, especially at 3 a.m.
// One deadpan sentence: the leftover, the excuse, the scapegoat,
// and the small act of evidence-hiding nobody planned for.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

const LINE =
  "3 a.m.: he ate the last cold satay skewer 'for protein,' " +
  "will blame his sister at breakfast, and I, the fridge light, " +
  "saw him plant the stick in her lunchbox.";

function main(): void {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE + "\n", "utf8");
}

main();
