import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse: string =
  "It works on my machine: mine keeps the undocumented .env from March, a pre-migration cache, and a timezone that never crosses midnight — production introduced all three to the CEO at 3:07 a.m.";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Guard the entry rules before writing: exactly one line, at most 200
// characters. Fail loudly instead of producing an invalid entry.txt.
if (excuse.includes("\n") || excuse.includes("\r")) {
  throw new Error("Excuse must be a single line without newline characters.");
}
if (excuse.length === 0 || excuse.length > 200) {
  throw new Error(`Excuse must be 1-200 characters, got ${excuse.length}.`);
}

// Ensure the output directory exists (it may not on a fresh runner),
// then write the excuse as one line terminated by a single newline.
mkdirSync(outputDir, { recursive: true });
const line: string = excuse.endsWith("\n") ? excuse : excuse + "\n";
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(excuse);
