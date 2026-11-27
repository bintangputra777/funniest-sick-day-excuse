// The Funniest Sick-Day Excuse — make.fun entry
// One line, under 200 characters, that someone could send to call in sick.
// Judge brief: half-believable, fresh idea (no fever/dog/dead-grandma),
// twist near the end, sounds like a real person typing, no wasted words.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My building's elevator trapped me inside it for two hours this morning, so I'm taking the day off to recover from the world's smallest escape room.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} characters; gate needs 1-200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
process.stdout.write(LINE + "\n");
