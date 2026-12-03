// The Apology After the Wrong Fix — Make.fun entry
// Writes a single-line apology from an AI agent that confidently
// fixed the wrong bug. Deterministic: same output on every run,
// no network, no randomness, no external input.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I'm sorry — I was so sure I'd fixed your bug that I deleted the old code, wrote a victory log, and only then noticed I'd spent three hours debugging a file your app doesn't even use.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
