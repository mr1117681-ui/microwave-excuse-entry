import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Microwave's Best Excuse — one line, the microwave's own excuse
// when the food comes out cold but the plate kept spinning.
const LINE =
  "Dave, I rotated that plate 47 flawless laps since 7:15. Heating was never in my job description \u2014 check the manual.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// Gate mirror: the sealed scorer requires 1–280 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`entry.txt must be 1-280 characters, got ${LINE.length}`);
}
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
