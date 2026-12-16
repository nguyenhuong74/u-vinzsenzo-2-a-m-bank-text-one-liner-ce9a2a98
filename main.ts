import { writeFileSync } from "node:fs";

const line =
  "hey, it's your checking account. congrats — that $164 haunted doll you just bought at 2:11 a.m. is now the most valuable thing we own. rent's Friday, btw.";

if (line.length < 1 || line.length > 179) {
  throw new Error(`entry must be 1-179 characters, got ${line.length}`);
}

const payload = `${line}\n`;

// Prefer the grader's output path, then a local file, then stdout.
function writeEntry(text: string): void {
  for (const destination of ["/output/entry.txt", "./entry.txt"]) {
    try {
      writeFileSync(destination, text, "utf8");
      return;
    } catch {
      // Fall through to the next destination.
    }
  }
  process.stdout.write(text);
}

writeEntry(payload);
console.log(line);
