import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const entry = readFileSync(join(here, "entry.txt"));
const text = entry.toString("utf8");
const charCount = [...text].length;
if (charCount < 1 || charCount > 200 || text.trim().length === 0) {
  console.error(`entry gate failed: ${charCount} chars`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output/entry.txt";
const outPath = outDir.endsWith("entry.txt") ? outDir : join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry);

const back = readFileSync(outPath);
if (!back.equals(entry)) {
  console.error("entry mismatch after write");
  process.exit(1);
}
process.stdout.write(entry);
