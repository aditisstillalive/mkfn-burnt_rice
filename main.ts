// Save the Burnt Rice — entry program.
// Writes three short, safe rescue steps for the unburnt top layer of a scorched pot
// of rice to /output/entry.txt, after checking them against the gate (1–280 chars).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STEPS: string[] = [
  "Heat off, pot onto a cold wet towel. Don't stir; the smell climbs while it sits.",
  "Spoon the top rice into a wide bowl, centre out, no pressing. Leave the bottom 1 cm and every brown grain.",
  "Fork-fluff, 2 min uncovered so smoky steam escapes, then 5 min under a dry towel.",
];

const text = STEPS.map((s, i) => `${i + 1}. ${s}`).join("\n");

if (STEPS.length !== 3) throw new Error("need exactly three steps");
if ([...text].length > 280) throw new Error(`too long: ${[...text].length} chars`);

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`${[...text].length} chars\n${text}`);
