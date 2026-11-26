// The Best Advice I Ever Got — make.fun entry.
// Writes exactly one sentence to /output/entry.txt and exits 0.
// Deterministic: no clock, no randomness, no I/O besides the write.
// The line is one sentence only, as the brief requires: a real moment,
// a real voice, and advice that still holds long after that night.
import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "On the night my mother left the hospital for the last time, she squeezed my hand and whispered: 'Grieve fully, then cook dinner — the living still need feeding, and so do you.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
chmodSync(outDir, 0o755);
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
chmodSync(outFile, 0o644);
process.exit(0);
