# Sprint 5, writing: 25 meal preps people really cook again (Omar, 2026-12-25)

The Boss: "Maybe add some more meal prep options by researching more". Mariam and Bilal found 44 with real readers' reviews. I chose these 25.
Read your items in their lists first: `team/feedback/s5-scout-mariam.md` (M) and `s5-scout-bilal.md` (B). Then `team/briefs/s3-method.md` (how a
beginner method is written) and one finished sheet of the same kind (`research/yusuf/recipes/50-…`, `54-…`, `15-…`, `64-…`).

| n | id | meal | from | say yes to |
|---|---|---|---|---|
| **Yusuf** | | | | |
| 65 | intl-korean-beef-rice-bowl-box | lunch | M1 | double sauce, half the sugar, quick cucumber in a pot |
| 66 | intl-egg-roll-bowl-box | lunch | M2 | one pan; beef or chicken mince, a lot of cabbage |
| 67 | med-dense-bean-chicken-salad-box | lunch, cold | M3 | two kinds of beans, herbs, sharp dressing; no pork |
| 68 | intl-beef-bean-freezer-burrito-box | lunch | M4 | a real freezer batch; how to roll; how to heat from frozen |
| 69 | intl-burger-bowl-potatoes-box | lunch | M5 | yogurt burger sauce and salad in pots |
| 70 | intl-honey-sesame-chicken-rice-box | lunch | M7 | thighs, enough sauce, broccoli |
| 71 | intl-peanut-noodles-chicken-box | lunch, cold | M9 | creamy, extra dressing in a pot |
| 72 | intl-banh-mi-beef-bowl-box | lunch | M10 | loose mince, quick-pickled carrot, good cold |
| **Zainab** | | | | |
| 73 | intl-peri-peri-chicken-rice-box | lunch | B3 | one pan |
| 74 | med-halal-cart-chicken-rice-box | lunch | B5 | yellow rice, white yogurt sauce |
| 75 | pk-butter-chicken-rice-portion | dinner | B1 | the only desi one; less cream; freezer boxes |
| 76 | intl-cottage-pie-portion | dinner | B2 | freezer; say honestly that the two cooks disagree on frozen mash |
| 77 | intl-chicken-enchiladas-portion | dinner | B4 | home-made sauce from tomato and spices |
| 78 | intl-white-chicken-chilli-portion | dinner | B6 | white beans; dairy after thawing |
| 79 | intl-beef-stroganoff-portion | dinner | B8 | yogurt sauce that does not split; no wine |
| 80 | intl-cajun-chicken-pasta-portion | dinner | B7 | mix the spice yourself |
| **Javier** | | | | |
| 81 | es-lentejas-pollo-portion | dinner | B12 | smoked paprika instead of chorizo |
| 82 | intl-salmon-fish-cakes-portion | dinner | B17 | tinned salmon; freezer |
| 83 | med-rolled-doner-pita-portion | dinner | B19 | the baking-paper trick; pita, salad, garlic yogurt |
| 84 | intl-blended-baked-oats-portion | breakfast | M6 | banana and cocoa; oven, not microwave |
| 85 | intl-blueberry-cottage-bake-portion | breakfast | M16 | bake it long enough; say it can come out wet |
| 86 | intl-yogurt-bagel-egg-portion | breakfast | M11 | freeze them sliced |
| 87 | intl-oat-peanut-bites-yogurt-box | snack | M12 | small portion plus a protein yogurt |
| 88 | intl-soy-eggs-edamame-box | snack | M20 | halal soy, water, out of the sauce after a day |
| 89 | intl-buffalo-chicken-dip-box | snack | M22 | with carrot and celery |

## How to work

- One file per prep: `research/yusuf/recipes/NN-<short-name>.mjs`. Touch no other file. Three people work at once: **do not run `build.mjs` without
  `--check`, `calc.mjs` without a number, `fetch.mjs`, or prettier on the whole repo, and do not commit.**
- Numbers: `node research/yusuf/calc.mjs 65`. Full check, nothing written: `node research/yusuf/build.mjs --check 65-72` (`--show` prints the method as the
  app shows it). Finished = every sheet passes the check with no `MISS`.
- Ingredients: use the ids in `research/yusuf/ingredients.mjs`; I added 40 on 25 December (last block above "spices"). Something missing? Tell me in your
  report, or use the nearest one; do not edit the file. A missing cooking yield goes in your sheet as `yields: { key: { f, src } }` with a real source.
- Storage rules are strict on purpose: cooked rice, pasta and noodles keep 1 day in the fridge and freeze 1 month; cooked meat 3 days. For more days use a sealed
  rice cup, freeze the boxes, or cook the pasta the night before (`later`). A recipe that a reader kept 5 days still follows our rule.
- Open at least one of the published recipes yourself (web fetch) so the amounts and steps start from a real one. A page that refuses you: leave it, use
  another. Never open YouTube, TikTok, Reddit or the Mercadona shop. Send nothing about this project or the Boss to any site. Our words, never copied text.
- `references`: the pages you used, with `read: 'opened 2026-12-25'`, or `'opened by Mariam 2026-12-25'` if only she or Bilal opened it.
- **`tried: { text, title, url }`** (new, at most 220 characters, the url is one of the references): what people who cooked the published recipe say, in our
  words, true to the scouts' notes, with one warning if there was one. Example: "745 ratings, 4.89 of 5. Readers take it to work and like the leftovers; some found it dry on
  the rice, so we make more sauce." Never write that we tested or cooked it (M-28).
- What readers complain about most: dry chicken, too little sauce by day 3, soggy bread, bland, too sweet, too salty, watery vegetables, mushy pasta or rice from the freezer.
  Each method deals with the ones that fit: what goes in the small pot, water or cover when heating, power and time.
- The Boss: a beginner, short on time, eats halal, lives in Barcelona. Few dishes to wash, plain words, household measures next to the grams, one action per
  step, "Done when" a beginner can see. Nothing with pork, alcohol, wine, mirin or unstated gelatine. If a pack needs a label check (wraps, cottage cheese, whey), `halal.status` is `check`
  and the reason says what to look for. Offer a halal way to make it when there is one.
- `cuisine` one of desi, spanish, mediterranean, italian, mexican, asian, middle-eastern, international. `shortName` at most 22 characters. Names in en, es, ca (Zainab: ur and roman too for 75).
- `aliases`: the words people type, in English and Spanish, and the viral name ("egg roll in a bowl", "big mac bowl").
- Portions as in the targets by meal (`RULES.mealPrep.targetsBySlot`). Batches of 4; burritos, bites and other freezer things may be 6 or 8.

## Report (short)

A table: n, kcal, protein, fibre, hands-on and total minutes, what you started from, what you changed. Then: anything you are not sure of, and what Dr. Ayesha should look at first.
