import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a one-line hotel review a cat leaves for its human, the
// human as the stay, at most 159 characters, no mercy. Two stars:
// room service and the bed (warm, and already the reviewer's) earn
// theirs; the staff lose the rest for the oldest feline grievance
// there is, doors closed like the staff own the place.
const stars = "★★☆☆☆";
const review =
  "Room service excellent, bed warm and already mine, but the staff keep closing doors like they own the place.";
const line = `${stars} ${review}`;

// Gate self-check: this contest's sealed scorer only judges UTF-8
// text of 1 to 159 characters on a single line, never blank.
if (line.length < 1 || line.length > 159 || line.includes("\n") || !line.trim()) {
  throw new Error(`review out of gate bounds: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
