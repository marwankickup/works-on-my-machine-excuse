import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse: string =
  "It works on my machine: mine keeps the undocumented .env from March, a pre-migration cache, and a timezone that never crosses midnight — production introduced all three to the CEO at 3:07 a.m.";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
console.log(excuse);
