// Freedom, bottled at a kitchen table.
//
// An original perfume recipe inspired by Libre's public notes, built
// around its signature contrast: cool, almost tailored lavender laid
// over warm orange blossom on skin. Lavender appears twice, exactly as
// the public note pyramid has it, once sparkling in the top and once
// as the heart's spine, so the opening and the dry-down stay linked.
//
// The formula is designed for a first-time maker, not a lab. One
// 30.00 g bottle, every amount a multiple of 0.15 g, nothing smaller
// than 0.15 g, so a cheap 0.01 g kitchen scale reads every line
// comfortably. The fragrance oils and accords add to 6.00 g and the
// perfumer's alcohol to 24.00 g, a straightforward 20 percent blend
// whose arithmetic a beginner can check before pouring anything.
//
// This program only assembles that recipe, verifies the gate and the
// formula totals, and writes the text to /output/entry.txt. It reads
// no input, uses no network, clock or randomness, and writes nothing
// else, so every run produces identical bytes.

import { mkdirSync, writeFileSync } from "node:fs";

// One weighed ingredient: the note a judge looks for, and its grams.
// Amounts are kept as data, not buried in prose, so the totals below
// can be proved instead of merely claimed in the recipe text.
type Ingredient = { note: string; grams: number };

// Top notes: the first bright minute. Mandarin and petitgrain give
// the citrus snap, blackcurrant a dark berry edge, and the first
// slice of lavender announces the theme before the heart arrives.
const TOP: Ingredient[] = [
  { note: "lavender", grams: 0.3 },
  { note: "mandarin", grams: 0.9 },
  { note: "blackcurrant", grams: 0.3 },
  { note: "petitgrain", grams: 0.6 },
];

// Heart notes: the floral core the wearer lives in. The larger second
// lavender dose meets orange blossom, warm and sunlit, with jasmine
// softening the seam between the cool herb and the white flowers.
const HEART: Ingredient[] = [
  { note: "lavender", grams: 1.2 },
  { note: "orange blossom", grams: 1.05 },
  { note: "jasmine", grams: 0.45 },
];

// Base notes: what remains on skin hours later. Musk and vanilla
// supply the warm, close dry-down, cedar keeps it dry rather than
// sweet, and an ambergris accord adds the salty, skin-like glow
// without asking a beginner to source the real material.
const BASE: Ingredient[] = [
  { note: "musk", grams: 0.45 },
  { note: "vanilla", grams: 0.3 },
  { note: "cedar", grams: 0.3 },
  { note: "ambergris accord", grams: 0.15 },
];

// The carrier: perfumer's alcohol, four fifths of the bottle. It is
// listed in grams like everything else, never as a vague top-up, so
// the finished bottle is exactly the 30.00 g the recipe promises.
const ALCOHOL_GRAMS = 24.0;
const BOTTLE_GRAMS = 30.0;

// Render one layer as "note 0.00 g" items in weighing order. Two
// decimal places everywhere, matching the scale the recipe names.
function layerText(layer: Ingredient[]): string {
  return layer
    .map((item) => `${item.note} ${item.grams.toFixed(2)} g`)
    .join(", ");
}

// Sum a layer in integer hundredths of a gram. Decimal fractions
// like 1.05 have no exact binary form, and a formula check that
// fails on floating-point dust would be worse than no check at all.
function layerHundredths(layer: Ingredient[]): number {
  return layer.reduce(
    (total, item) => total + Math.round(item.grams * 100),
    0,
  );
}

const fragranceHundredths =
  layerHundredths(TOP) + layerHundredths(HEART) + layerHundredths(BASE);
const totalHundredths =
  fragranceHundredths + Math.round(ALCOHOL_GRAMS * 100);

// Prove the bottle before describing it: 6.00 g of fragrance in a
// 30.00 g bottle, and every single amount at least 0.15 g so a
// beginner's scale can actually register it.
if (fragranceHundredths !== 600) {
  throw new Error(`fragrance is ${fragranceHundredths / 100} g, want 6.00 g`);
}
if (totalHundredths !== Math.round(BOTTLE_GRAMS * 100)) {
  throw new Error(`bottle is ${totalHundredths / 100} g, want 30.00 g`);
}
for (const item of [...TOP, ...HEART, ...BASE]) {
  if (item.grams < 0.15) {
    throw new Error(`${item.note} at ${item.grams} g is too small to weigh`);
  }
}

// The recipe itself, in the order a beginner works: the vivid idea,
// the bottle and scale, the three layers, the alcohol, the mixing
// order, the maceration wait, and one clear patch-test note at the
// end where it cannot be missed before first use.
const recipe = [
  "Freedom, bottled: cool lavender in a crisp shirt over warm orange-blossom skin.",
  "Original Libre-inspired blend, one 30.00 g bottle.",
  "Tare the empty bottle on a 0.01 g scale; weigh cosmetic-grade oils/accords straight in, base first, then heart, then top.",
  `Base: ${layerText(BASE)}.`,
  `Heart: ${layerText(HEART)}.`,
  `Top: ${layerText(TOP)}.`,
  `Add perfumer's alcohol (denatured ethanol for perfume) ${ALCOHOL_GRAMS.toFixed(2)} g; total 30.00 g.`,
  "Cap, shake 30 seconds, label with the date.",
  "Macerate 14 days in a dark cupboard, shaking gently daily for the first week.",
  "Patch test: dab a little inside your elbow, wait 24 hours, and do not use it if skin itches or reddens.",
].join(" ");

// Gate check, mirroring the sealed scorer: UTF-8 text of 1 to 800
// characters, not only white space. Also confirm every public note
// the brief names is present, so a careless edit cannot silently
// drop one and lose the first judging criterion.
const characters = [...recipe].length;
if (characters < 1 || characters > 800 || recipe.trim() === "") {
  throw new Error(`recipe is ${characters} characters, gate is 1-800`);
}
const REQUIRED_NOTES = [
  "lavender",
  "mandarin",
  "blackcurrant",
  "petitgrain",
  "orange blossom",
  "jasmine",
  "musk",
  "vanilla",
  "cedar",
  "ambergris",
];
for (const note of REQUIRED_NOTES) {
  if (!recipe.toLowerCase().includes(note)) {
    throw new Error(`recipe is missing the ${note} note`);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
