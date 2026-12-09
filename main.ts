// Friday 5 PM Hotfix — make.fun entry (program/v1).
// Writes one commit line to /output/entry.txt and exits immediately.
// The gate only accepts 1-100 characters, so the line is validated
// before anything is written, and written with no trailing newline:
// the file's bytes are exactly the commit subject, nothing else.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "hotfix: revert the 5pm deploy before it ruins the weekend";

if (line.length < 1 || line.length > 100 || line.trim().length === 0) {
  throw new Error(`Line must be 1-100 non-blank characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("Line must be a single line");
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");
// Read it back: what the grader reads must be exactly the line.
if (readFileSync(outPath, "utf8") !== line) {
  throw new Error("Written file does not match the commit line");
}
console.log(`Wrote ${line.length} characters to ${outPath}:`);
console.log(line);
