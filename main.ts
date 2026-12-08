import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "Sizzle seasoning in hot oil until mahogany-dark, nutty with toasted shallot, then toss drained noodles with starchy water into a glossy emulsion clinging to each springy strand.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), sentence, "utf8");
