# Review: Sprint 4, Omar's fourth food wave (Dr. Ayesha Siddiqui)

**Date:** 2026-12-25. **Specs:** `research/everyday/spec-omar.mjs`, `spec-omar-pk.mjs`. **Ledger:** `research/review/reviewed.mjs`, block "Sprint 4, Omar wave 4".
Labels were read on Open Food Facts (OFF) on 2026-12-25. kcal are per 100 g, old to new.

**Result:** 9 records reviewed: 2 passed with the same numbers and halal status, 7 corrected (4 with new numbers), 0 removed.

## New numbers (4)

| Id | Change | Why | Source |
|---|---|---|---|
| intl-pasta-alfredo | 154 → 204 kcal, fat 7.7 → 14 g, sodium 266 → 577 mg | The home row of the survey is a light sauce. RecipeTin Eats' own amounts (butter, cream, parmesan) give about 224 | USDA 2708855, the restaurant row, grade B. A note gives 154 for a light white sauce |
| pk-rabri | 269 → 235 kcal, protein 11.3 → 9.9 g | The page ends at 2 cups, not 480 g: 475 ml at 1.1 g/ml (assumed) plus nuts is about 550 g | Same recipe. First portion is now ¼ of the pot, 138 g, 323 kcal (a small katori was 438, now 402) |
| intl-thai-curry-chicken | sodium 150 → 243 mg; kcal same (128) | Onion and garlic stand in well for the energy of curry paste but have no salt. 3 g salt added for 60 g paste | OFF pastes: Vitasia 3.3, Aldi 5, KOH Thai 7.6 g salt per 100 g; Aroy-D 13.6 and Mae Ploy 15.3, so theirs is saltier |
| intl-jelly-zero | 10 kcal same; protein 1.9 → 1.7 g, carbs 1.2 → 0.7 g, pot 100 → 90 g | The Hacendado label used is listed for Portugal only | OFF 7622201735036 Royal 0 %, sold in Spain |

## Other fields (3)

- intl-jelly: halal reason rewritten, see below. Numbers match the label.
- med-kibbeh: `halal` → `check`; "1 large piece, 85 g" added (SBS and Saveur amounts give 83 to 90 g; 55 g is Omar's assumption). Two pages added.
- med-fattoush: the reason said "between the two recipes (185 and 191 kcal)", but ours is 219 a bowl. RecipeTin Eats' amounts give 218. Text and source corrected, numbers kept.

## Halal

- intl-jelly: "Gelatina means gelatine, postre gelificado means seaweed gum" was wrong both ways. Hacendado, Dia and Lidl sell "Gelatina" with carragenano; a Lidl "postre gelificado" has gelatine. It now says: read the ingredients. Our own label lists carmine (E-120), and the text says so.
- med-kibbeh: usually eaten out, and restaurant meat in Spain is `check` (NUTRITION §4.6).
- intl-pasta-alfredo: the bacon and ham warning moved from the note to the halal reason. Thai curry: fish sauce now named.

## Passes worth a word

- pk-sohan-halwa (473): the ghee is fitted to the maker's range, fine for grade C because the text says so. The two recipes give about 505 and 560. One packet (OFF 0628942972607, Canada) says 350, but its macros add up to only 62.5 g of 100 g, too little for a dry sweet; not used.
- med-kibbeh frying oil: 4 g per 100 g accepted. Brazil's TACO table (read on a third-party page) has 254 kcal, 14.9 g protein, 15.8 g fat for fried kibbeh; ours 270, 17.2 and 14.6.
- med-borek (297): amounts match Nomad Paradise exactly; packets of cheese or spinach börek on OFF are mostly 230 to 316. The 12 % baking loss is assumed.
- `sweet-dessert` lower limit 90 → 8: accepted; the energy check (G6) still catches a mistyped kcal. Half a ración of paella, 230.7 g: accepted.

## Not opened

Eight pages refuse automated readers: Hot Thai Kitchen; The Mediterranean Dish (börek, kibbeh, fattoush); Feel Good Foodie (kibbeh, fattoush); Give Recipe; Veg Recipes of India. I did not check what the specs take from them. Every recipe has at least one cited page that I read.
