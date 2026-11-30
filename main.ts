import { mkdirSync, writeFileSync } from "node:fs";

const line = "I named a variable `temp` in 2019. It now runs payroll.";

if (line.length > 140 || line.length < 1) {
  throw new Error("entry must be 1-140 characters, got " + line.length);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
