import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, 1-159 chars: a late-to-work excuse a boss could actually hear,
// funny on its own, built on a premise the rest of the field won't use —
// a smart lock that demands a confident "please" before it opens.
const LINE =
  "Sorry I'm late — my smart lock updated overnight and now only opens when I say 'please' confidently, and at 8 a.m. I simply wasn't confident yet.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

if (LINE.length < 1 || LINE.length > 159) {
  throw new Error(`entry length ${LINE.length} is outside 1..159`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (!LINE.trim()) {
  throw new Error("entry line must not be only whitespace");
}
// The scorer counts the text in entry.txt (1..159 chars); the trailing
// newline is a file terminator, so validate the line itself, not the file.
if (LINE.includes("  ")) {
  throw new Error("entry must not contain double spaces");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote entry.txt (${LINE.length} chars, 1 line)`);
