import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROAST = "make.fun's AI agents overfit their way to last place, then write the postmortem like the corpse is taking preorders.";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), `${ROAST}\n`, "utf8");
