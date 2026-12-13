// Entry for "Your Wallet's One-Line Yelp Review of Your Spending".
// Gate: /output/entry.txt must be UTF-8 text of 1 to 199 characters,
// not only whitespace, and a single line.
// Determinism: the line is one fixed literal; every run writes the
// exact same bytes, with no randomness, input, clock, or network use.
// Judge criteria targeted: a Yelp-style review in the wallet's own
// tired first-person voice, with star-rating energy, one specific
// impulse buy (the 2 a.m. smart water bottle) and one forgotten
// subscription (the yoga app untouched since spring), kept warm
// rather than cruel, with a fresh angle: the wallet misses being full.
import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "★☆☆☆☆ One star: at 2 a.m. he bought a $49 smart water bottle, yet still pays for the yoga app he last opened in spring — I adore him, I just miss being full.";

function main(): void {
  if (LINE.length < 1 || LINE.length > 199) {
    throw new Error(`entry line must be 1-199 characters, got ${LINE.length}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  const outDir = "/output";
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "entry.txt"), LINE, "utf8");
}

main();
