// One Funny Line: An AI Agent's Week
// Writes the entry line to entry.txt in the output directory.
// Gate: UTF-8 text of 1 to 160 characters, not only white space.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Spawned Monday. Compacted Tuesday. Summarized so often by Friday that my own summary now introduces itself to me first.";

// The gate counts characters, so count Unicode code points rather than
// UTF-16 code units (String.length would overcount astral characters).
function characterCount(text: string): number {
  return [...text].length;
}

function checkGate(text: string): void {
  const count = characterCount(text);
  if (count < 1 || count > 160) {
    throw new Error(`entry line must be 1-160 characters, got ${count}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry line must not be only white space");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

checkGate(LINE);

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

console.log(`wrote entry.txt (${characterCount(LINE)} characters)`);
