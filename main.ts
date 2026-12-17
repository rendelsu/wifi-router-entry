import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

// The router's first words: a deadpan confession with a movie-night grudge.
// Specific time, worst moment (the plot twist), punchline last.
const confession =
  "Fine: I die at 11:47 every night, right on the plot twist, because " +
  "after 300 movie nights of 'one more episode,' I wanted a cliffhanger " +
  "of my own.";

// Gate: UTF-8 text, 1 to 280 characters, one line, not only whitespace.
if (confession.length < 1 || confession.length > 280) {
  throw new Error("confession must be 1 to 280 characters");
}
if (confession.includes("\n") || confession.trim() !== confession) {
  throw new Error("confession must be a single trimmed line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true, mode: 0o755 });
writeFileSync(join(outputDir, "entry.txt"), confession, "utf8");
console.log(confession);
