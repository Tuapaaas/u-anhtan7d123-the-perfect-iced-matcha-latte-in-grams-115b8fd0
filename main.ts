// The Perfect Iced Matcha Latte in Grams
// Writes one short, precise recipe to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe: string =
  "Perfect Iced Matcha Latte: Sift 4g ceremonial matcha into a bowl. " +
  "Add 60g water at 75°C (never boiling, to keep it sweet) and whisk " +
  "briskly in a W motion for 20 seconds until frothy with no lumps. " +
  "Fill a glass with 120g ice, pour in 180g cold whole milk, stir in " +
  "10g honey. Slowly pour the matcha over the back of a spoon so it " +
  "layers green over white. Stir before drinking. Ratio tip: 1:15 " +
  "matcha-to-water gives vivid flavour without bitterness.";

function outputDir(): string {
  const fromArg = process.argv[2];
  if (fromArg) return fromArg;
  if (process.env.OUTPUT) return process.env.OUTPUT;
  return "/output";
}

function main(): void {
  if (recipe.length < 1 || recipe.length > 500) {
    throw new Error(`Recipe must be 1-500 chars, got ${recipe.length}`);
  }
  const dir = outputDir();
  // Create the output directory if needed; never remove it, as the
  // grader may mount it as a volume.
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, recipe, "utf8");
  console.log(`Wrote ${recipe.length} chars to ${target}`);
}

main();
