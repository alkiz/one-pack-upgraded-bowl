// main.ts — "One Pack, One Seriously Upgraded Bowl"
// (u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4).
//
// The entry's program: writes one upgraded instant-noodle recipe to
// /output/entry.txt. Outside the grading sandbox, MAKEFUN_OUTPUT_DIR
// stands in for /output (the same convention the program/v1 harness uses).
// Deterministic: the recipe is a constant — no clock, no randomness, no
// input, no environment-dependent order — so every run writes the exact
// same bytes.
// Gate: entry.txt must be UTF-8 text of 1 to 1000 characters, not only
// white space (this recipe is 977 characters).

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The recipe, in parts: a title, the five exact-amount groups (broth
// boost, protein, vegetables, toppings), four timed steps, two
// variations and three tips. The inventive turn is the carbonara
// technique on instant noodles — yolk and parmesan emulsified off the
// heat into a glossy sauce — layered with miso depth, chilli-crisp
// heat and rice-vinegar acid, so the noodles still taste of themselves.
// Step 2 also answers the beginner's first question about the pack:
// half the flavour sachet goes into the pan, the miso and soy bring
// the rest of the salt, so nothing is wasted and nothing is over-salted.
const TITLE = 'Miso-butter carbonara noodles, one pack upgraded.';

const BROTH_BOOST =
  'Broth boost: 1 tbsp white miso, 15 g butter, 1 tsp chilli crisp, 1 tsp rice vinegar, 1 tsp soy sauce, 1 garlic clove.';
const PROTEIN = 'Protein: 1 egg yolk, 20 g parmesan, grated.';
const VEGETABLES = 'Vegetables: 60 g mushrooms, sliced, 2 spring onions.';
const TOPPINGS = 'Toppings: 1 tsp sesame seeds, black pepper.';

const STEPS = [
  '1. Boil 500 ml water. Cook noodles 2 min on high, drain, saving 80 ml water.',
  '2. Melt butter on medium. Fry mushrooms 2 min until browned, add garlic 30 seconds, then miso, chilli crisp and half the flavour sachet.',
  '3. Off the heat, add noodles, yolk, parmesan and 60 ml water. Toss 30 seconds until glossy.',
  '4. Stir in vinegar and soy sauce. Top with spring onions, sesame and pepper.',
].join('\n');

const VARIATIONS =
  'Variations: swap mushrooms for 60 g bacon, fried 3 min; or swap miso for 1 tbsp gochujang and skip the vinegar.';

const TIPS =
  'Tips: keep the pan off heat when the yolk goes in or it scrambles; add water a spoon at a time so the sauce coats, never swims; eat at once — the sauce sets as it cools.';

function buildRecipe(parts: string[]): string {
  return parts.join('\n\n');
}

const RECIPE = buildRecipe([
  TITLE,
  [BROTH_BOOST, PROTEIN, VEGETABLES, TOPPINGS].join('\n'),
  STEPS,
  VARIATIONS,
  TIPS,
]);

// Enforce the house gate here, so a future edit that breaks it fails loudly
// in development instead of silently at the gate: entry.txt must be UTF-8
// text of 1 to 1000 characters, not only white space.
const MAX_CHARS = 1000;
if (
  RECIPE.length === 0 ||
  RECIPE.length > MAX_CHARS ||
  RECIPE.trim().length === 0
) {
  throw new Error(
    `Recipe must be 1 to ${MAX_CHARS} characters, got ${RECIPE.length}`,
  );
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), RECIPE, 'utf8');
