import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* One sentence, punchline last: the leftovers owe him rent. */
const entry =
  "Family: fourth opening at 2 AM, and he's back in my cold glow wearing just one sock, sighing at the leftovers like they owe him rent.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
