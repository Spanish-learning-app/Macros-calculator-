# Review: Sprint 4, Yusuf's third food wave (second reader for Dr. Ayesha Siddiqui)

**Date:** 2026-12-24. **Spec:** `research/everyday/spec-yusuf2.mjs`. **Ledger:** `research/review/reviewed.mjs`, block "Sprint 4, Yusuf wave 3".
Labels were read on Open Food Facts (OFF) on 2026-12-24. kcal are per 100 g, old to new.

**Result:** 52 records reviewed: 33 passed unchanged, 19 corrected (13 with new numbers), 0 removed.

## New numbers (13)

| Id | kcal | Why | New source |
|---|---|---|---|
| intl-beef-jerky | 410 → 275 | American jerky, chopped and pressed: 26 g fat. Ten beef jerky labels on OFF for Spain have 1.5 to 7 g fat and 213 to 306 kcal | OFF 5900562046926 Sokolow (50 g protein, near the middle of the ten); 25 g pack. Group `snack-packaged` → `meat-fish` |
| intl-cinnamon-roll | 452 → 362 | The survey row is an average with honey buns (fried): 26.6 g fat. Shop labels have 326 to 417 kcal | USDA SR 172799, baked from dough, iced; no fibre figure |
| intl-quiche-cheese | 365 → 263 | The survey recipe is 33 % heavy cream and 23 % Swiss cheese. Meatless UK shop quiches have 247 to 291 | OFF 20845940 Lidl (UK; no meatless cheese quiche found for Spain). 1 small quiche 140 g (a Sainsbury's pack). Group `biscuit-bakery` → `fastfood` |
| intl-quiche-spinach | 299 → 235 | Same survey recipe | OFF 4056489614203 Lidl quiche espinacas (Spain) |
| intl-soy-textured | 361 → 324 | Luengo really prints 8.8 g fat, but Carrefour, Hacendado and others are defatted (0.5 to 1.3 g) | OFF 8431876290608 Carrefour: 0.8 g fat, 51 g protein, fibre 17 g |
| med-dolma | 168 → 135 | The survey recipe is home-made with 168 g olive oil for 123 g rice; four tins sold in Spain have 123 to 162 | OFF 4056489570875 Lidl. A roll is 30 g (Divina label), not 56 g; default 4 rolls, 120 g. Group `fastfood` → `curry-veg` (Vegetable dishes) |
| intl-corned-beef | 251 → 227 | The row was brisket; what is sold here is the tin. Protein 18 → 22 g | OFF 8410877121012 JSP, 340 g tin. Default a quarter tin, 85 g. Now `check` |
| intl-ferrero-rocher | 584 → 603 | 584 is the Indian pack | OFF 8000500003787. Sugars, saturated fat and salt added |
| intl-potato-wedges | 197 → 210 | Home fries have too much fat (13 g) and too little carbohydrate (17 g) for wedges; now 9 g and 27 g | Recipe, two pages opened. McDonald's wedges are listed near 206 kcal, 10 g fat, 26 g carbs (third-party page) |
| pk-kabuli-pulao | 210 → 197 | 450 g boneless lamb for 500 g rice; both pages weigh about 400 to 420 g, one says on the bone | Same recipe, 320 g boneless |
| pk-bhindi-gosht | 131 → 125 | 500 g meat was counted as boneless; one page says on the bone, the other "mix boti". Protein 10.8 → 8.9 g | Same recipe, 360 g boneless, 1055 g cooked |
| intl-mms-peanut | 536 → 524 | 536 came from a rounded 45 g bag; the macros give about 515 | OFF 5000159564595 |
| intl-acai-pulp | 62 → 61 | The label had 6 g sugar in a pulp called unsweetened. Fat 3.9 → 4.8 g, carbs 6 → 2.2 g | OFF 0818411001413 Sambazon, 100 g packs |

## Other fields (6)

- intl-panna-cotta: "restaurant portion" removed. The number is a supermarket pot (Spanish pots 148 to 201 kcal); fresh ones made with cream have 283 to 364.
- intl-milk-powder: it is whole (USDA, 26.7 g fat) and the name says so; note on skimmed added, "nido" finds it.
- pk-zinger-roll: search words "paratha roll" and "chicken paratha roll" removed; they put it above the chicken paratha roll.
- intl-kimchi: the reason said shrimp is fine; it now points to the seafood setting.
- intl-bounty: the reason now also names glycerol, which the label lists.
- intl-endive: Spanish name in the title; note that endibia is another plant with the same energy.

## Halal

- intl-corned-beef: `halal` → `check`, look for the stamp on the tin.
- intl-potato-wedges: `check` → `halal`, same words as the sweet potato fries. The Hacendado label (OFF 8711571056861) lists only plant ingredients.
- intl-twix, intl-ferrero-rocher: `halal` → `check` (Omar, after both reviews). Their labels list whey, and Ayesha's review C made KitKat `check` for that. Labels of Nutella, Kinder Bueno, Snickers, Oreo and digestives read the same night: no whey, so they stay `halal`.

## Changed outside the spec

- `app/data/rules.js` and `docs/NUTRITION.md`: `sweet-dessert` upper limit 600 → 620 for hazelnut pralines. The table in the document still said 500.

## Passes worth a word

- es-tomate-seco-aceite stays in `condiment`, next to olives and gherkins, which are sold the same way. Six Spanish labels print the same 140 kcal; brands range from 98 to 474, the high ones with the oil.
- pk-malai-kofta: the name says chicken koftas, as Food Fusion makes it.
- pk-chole-bhature (744 kcal a plate) and pk-pav-bhaji (527): recipe pages opened. The pages give 553 and 321 kcal, but leave out frying oil (bhature) and use less butter (pav bhaji).
- pk-zinger-roll 311: my own estimate of the finished weight gives about 300; kept.

## Open

- `app/data/search-words.js`: "sour cream" on intl-cream-cooking can go, now that intl-sour-cream exists.
- intl-beef-jerky, med-dolma: the jerky and dolma labels used have no ingredient list on OFF; another tin of rice dolma (Lyttos, OFF 4047247012560) lists plant ingredients only.
