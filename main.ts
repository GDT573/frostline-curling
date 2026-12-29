// Frostline Curling — entry point (Node 22, no dependencies).
//
// Usage:  node main.ts
//
// Copies the static game into ./out/ and prints how to play.
// The game itself is a single self-contained HTML file that runs
// offline in a desktop browser; this script only stages the files.

import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root: string = dirname(fileURLToPath(import.meta.url));
const gameDir: string = join(root, "game");
const outDir: string = join(root, "out");
const source: string = join(gameDir, "index.html");
const target: string = join(outDir, "index.html");

if (!existsSync(source)) {
  console.error(`Frostline Curling: missing game file at ${source}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

const sizeKb: string = (statSync(target).size / 1024).toFixed(1);

console.log("Frostline Curling");
console.log("=================");
console.log(`Staged game/index.html -> out/index.html (${sizeKb} KiB, single file, no network requests).`);
console.log("");
console.log("How to play:");
console.log(`  Open ${target} in a desktop browser (double-click works; fully offline).`);
console.log("  Or open game/index.html directly — same file.");
console.log("  Add ?demo=1 to the URL for a mid-end demo scene.");
console.log("");
console.log("Controls:");
console.log("  Mouse            aim (dotted line previews the curl)");
console.log("  A / D or arrows  set curl (spin) up / down");
console.log("  Hold Space/mouse charge power, release to deliver (gold zone = draw weight)");
console.log("  Sweep            while your stone slides, hold Space/mouse or scrub the mouse");
console.log("  R restart · M mute · Enter confirm");
console.log("");
console.log("Match: you (red) vs CPU (blue), 4 ends, 8 stones each per end.");
console.log("Closest stone to the button scores; the non-scoring team takes the hammer.");
