import { mkdirSync, writeFileSync } from "node:fs";

const OUT = "/output/entry.txt";

// One line, said straight-faced at the office door: the cat didn't just
// walk on the laptop — it quit my job for me.
const line =
  "Sorry I'm late — my cat walked across my laptop and sent my boss the resignation letter I never wrote.";

// Gate: /output/entry.txt must be UTF-8, 1-120 chars, not only whitespace.
// Fail loudly here instead of shipping an invalid entry.
if (line.length < 1 || line.length > 120 || line.trim().length === 0) {
  throw new Error(`line outside the 1-120 char gate: ${line.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, line, "utf8");
