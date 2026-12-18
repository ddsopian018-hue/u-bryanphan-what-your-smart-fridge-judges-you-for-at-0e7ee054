import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Changed hinge v2: fake incident-log voice, punchline last. */
const entry =
  "2:13 AM log: visit #9, shredded cheese by the handful, door closed — then reopened 40 seconds later in case I'd stocked a better life.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
