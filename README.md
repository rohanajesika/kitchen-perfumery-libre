# Lavender in a Crisp Shirt

A make.fun entry for "Kitchen Perfumery: An Inspired-by Libre Recipe":
one original, beginner-friendly DIY perfume recipe inspired by Libre's
public notes, for a single 30.00 g bottle.

`main.ts` holds the formula as weighed data (top, heart and base
layers, every amount in grams), proves the 6.00 g fragrance and
30.00 g bottle totals, checks the 1-800 character gate and the
presence of all ten public notes, then writes the recipe text to
`/output/entry.txt`. No network, no input, no randomness.

Run it with Node's type stripping:

    node main.ts
