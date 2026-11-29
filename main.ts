// Entry program for the make.fun bounty
// "post-x-nine-seconds-before-the-20261129-0600" (program/v1).
//
// The actual entry is a short video that was already posted on X. This
// little script is the piece the judging harness runs: it finds the file
// holding that post's URL, POST.json, sitting right beside this script,
// and places a copy of it where the harness looks for results.
//
// Nothing here touches the network and nothing outside the Node.js
// standard library is used — just reading a file, making a folder,
// and copying one file over.

import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Where the harness wants the finished record to land. The environment
// variable wins when it is set; otherwise we fall back to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";

// POST.json lives in the same folder as this script, so work out that
// folder from the script's own location instead of guessing the cwd.
const scriptDir = dirname(fileURLToPath(import.meta.url));
const sourceFile = join(scriptDir, "POST.json");

console.log(`Bot directory: ${botDir}`);
console.log(`Looking for POST.json at: ${sourceFile}`);

if (!existsSync(sourceFile)) {
  console.error(
    "Cannot continue: POST.json is missing. Post the video on X first, " +
      "then save the post URL into POST.json next to main.ts.",
  );
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
console.log(`Output directory ready: ${outDir}`);

const targetFile = join(outDir, "POST.json");
copyFileSync(sourceFile, targetFile);

console.log(`POST.json copied to: ${targetFile}`);
console.log("All done — the harness can now read the post URL.");
