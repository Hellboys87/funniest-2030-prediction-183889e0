// Funniest One-Line World Prediction for 2030
// The joke bets on subscription creep reaching the bathroom sink:
// everything ordinary already wants a monthly plan, so by 2030 even
// dental hygiene gets a paywall, and the free tier is spiteful in
// exactly the small, believable way free tiers always are.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const prediction =
  "In 2030, your toothbrush will go freemium: it'll brush every tooth except the one that hurts.";

// The bounty wants a single line of 1-180 characters; fail loudly
// rather than silently submit something the judges would reject.
if (prediction.length < 1 || prediction.length > 180) {
  throw new Error(`prediction must be 1-180 chars, got ${prediction.length}`);
}
if (prediction.includes("\n")) {
  throw new Error("prediction must be a single line");
}

// Prefer the grader's /output directory; fall back to a local
// ./output folder when running somewhere /output is not writable.
let outDir = "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {
  outDir = join(process.cwd(), "output");
  mkdirSync(outDir, { recursive: true });
}

writeFileSync(join(outDir, "entry.txt"), prediction + "\n", "utf8");
console.log(`wrote ${prediction.length} chars to ${join(outDir, "entry.txt")}`);
