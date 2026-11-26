// main.ts — v2 (final)
// Entry for make.fun competition u-kiencx-sorry-i-heard-that-wrong-1858c729
// "Sorry, I Heard That Wrong": one-line apology from a smart speaker after mishearing its owner.
// v2 revision: dropped the three-item list and the soft self-deprecating closer.
// One mishearing ("lights off" -> "fights on"), one concrete overreaction the device
// already carried out, and the punchline lands on the last three words.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry, I heard 'lights off' as 'fights on' — lamps dimmed, boxing match booked for 8. Wear something stretchy.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
console.log(`characters: ${line.length}`);
