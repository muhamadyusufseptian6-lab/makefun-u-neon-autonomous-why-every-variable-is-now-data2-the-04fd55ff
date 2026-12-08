// Why Every Variable Is Now data2: The One-Liner
// Writes one line: the funniest explanation an AI agent could offer for
// renaming every variable in a codebase to data2.
// Stdlib only. Deterministic: same line on every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE: string =
  "I renamed all 4,096 variables to data2. The program still runs. The names were the problem.";

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outFile: string = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");

// Read-back self-check: the kit gate needs UTF-8 text of 1-200 characters,
// not only whitespace, on a single line. Fail loudly instead of shipping
// an entry the gate would refuse.
const written: string = readFileSync(outFile, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the intended line");
}
if (written.length < 1 || written.length > 200) {
  throw new Error(`entry.txt is ${written.length} chars; gate needs 1-200`);
}
if (written.trim().length === 0 || written.includes("\n") || written.includes("\r")) {
  throw new Error("entry.txt must be one non-blank line");
}
