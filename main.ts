// Indonesia in One Line — make.fun entry
// (u-rainaaprilia-indonesia-in-one-line-13ce195d)
// Writes one line, at most 280 characters, promoting Indonesia to the
// world, to /output/entry.txt (or $OUTPUT_PATH).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Indonesia: seventeen thousand islands where volcano sunrises, black-sand beaches, rendang smoke and temple bells compete for your mornings — come and let the archipelago decide your plans for you.";

// Gate: the entry must be one line of 1-280 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 280 || LINE.includes("\n")) {
  throw new Error(`Entry line must be 1-280 chars with no newline, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("Entry line must not be only whitespace");
}

// The line must promote Indonesia through its places, food or culture.
if (!/Indonesia/i.test(LINE) || !/(volcano|beach|rendang|temple|island|mountain)/i.test(LINE)) {
  throw new Error("Entry line must promote Indonesia through its places, food or culture");
}

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, LINE, "utf8");
