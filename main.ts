// Santa's Funniest Excuse for the Wrong Gift
// Step 1: Choose one specific, modern logistics gag in Santa's voice.
// An upside-down barcode turning "toy train" into "toe trimmer" lands
// instantly, and blaming the elf plus Mrs. Claus confiscating the eggnog
// keeps it warm, clean, and unmistakably Santa.
const line =
  "Ho ho ho! Sorry, dear \u2014 the elf scanned your barcode upside-down, so 'toy train' became 'toe trimmer.' Mrs. Claus has confiscated the eggnog until New Year.";

// Step 2: Validate the entry before writing anything: it must be a
// single line of 1-200 UTF-8 characters, per the competition rules.
const charCount = [...line].length;
if (charCount < 1 || charCount > 200 || /[\r\n]/.test(line)) {
  throw new Error(`Invalid entry: ${charCount} chars`);
}

// Step 3: Resolve the output directory. The grader runs this file with
// MAKEFUN_OUTPUT_DIR pointing at a writable mount while the repo itself
// is read-only, so prefer that variable and fall back to ./output only
// for local runs where /output may not be writable.
const fs = require("fs");
const path = require("path");

function resolveOutDir() {
  const candidates = [
    process.env.MAKEFUN_OUTPUT_DIR,
    "/output",
    path.join(process.cwd(), "output"),
  ].filter(Boolean);
  for (const dir of candidates) {
    try {
      // Step 4: Create the directory recursively if needed. Never delete
      // or chmod the output directory itself; only its contents are ours.
      fs.mkdirSync(dir, { recursive: true });
      fs.accessSync(dir, fs.constants.W_OK);
      return dir;
    } catch {
      // Try the next candidate.
    }
  }
  throw new Error("No writable output directory found");
}

// Step 5: Write entry.txt (with a trailing newline) and make it
// world-readable so the grader can always pick it up.
const outDir = resolveOutDir();
const outFile = path.join(outDir, "entry.txt");
fs.writeFileSync(outFile, line + "\n", "utf8");
fs.chmodSync(outFile, 0o644);

console.log(line);
console.log(`(${charCount} chars) -> ${outFile}`);
