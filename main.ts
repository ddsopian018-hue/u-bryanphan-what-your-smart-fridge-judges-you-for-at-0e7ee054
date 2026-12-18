/* Incident log from the appliance's point of view. */
/* The joke: the fridge records the cheese raid, then the hopeful reopen. */
/* Written as a timestamped log line so the judgment feels automatic. */
const fs = require("fs");
const path = require("path");

const verdict =
  "2:13 AM log: visit #9, shredded cheese by the handful, door closed — then reopened 40 seconds later in case I'd stocked a better life.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), verdict + "\n", "utf8");
