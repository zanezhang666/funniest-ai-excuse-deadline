// The Funniest Excuse an AI Ever Gave — make.fun entry.
// Reads the one-line excuse from excuse.txt (shipped beside this file)
// and writes it to $MAKEFUN_OUTPUT_DIR/entry.txt, the artifact the
// judge reads. No network, no input, no randomness: the output is
// byte-identical on every run.
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const excuse = readFileSync(join(here, "excuse.txt"), "utf8").trim();

// The gate: /output/entry.txt must be UTF-8 text of 1 to 240 characters,
// a single standalone line, not only white space.
if (excuse.length === 0 || excuse.length > 240) {
  throw new Error(`excuse is ${excuse.length} characters; the gate allows 1-240`);
}
if (excuse.includes("\n")) {
  throw new Error("excuse must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
console.log(`wrote ${excuse.length} characters to ${join(outDir, "entry.txt")}`);
