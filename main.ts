// The Funniest Deadline Excuse — make.fun entry
// Writes a single first-person deadline excuse line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My report was done, but last night's update translated the whole thing into a language I don't speak.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`Wrote ${line.length} characters to /output/entry.txt`);
