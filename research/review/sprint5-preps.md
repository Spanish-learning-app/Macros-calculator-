# Review G: Sprint 5 meal preps 65-84 and 86-89 (Dr. Ayesha Siddiqui)

**Date:** 2026-12-25. **Sheets:** `research/yusuf/recipes/65-*.mjs` to `89-*.mjs` (85 was dropped). **Ledger:** `research/review/reviewed.mjs`.
**Result:** 24 preps reviewed, 14 corrected, 0 removed. All pass `build.mjs --check 65-89` and every target of their slot (kcal, protein, fibre).

How I checked: ingredient weights against the method text; kcal and protein again from the raw weights (every prep within 4 % for kcal and 0.5 g for protein); yields; sodium per box; halal; cooking, cooling and storage; the reader notes against the scouts' files. Nobody has cooked these recipes for us.

Salt aim: about 1,200 mg sodium a box or less (the first 64 are mostly 900 to 1,500 mg).

| No. | Prep | Sodium, mg | Halal | Result |
|---|---|---|---|---|
| 65 | Korean beef rice bowl | 1132 | halal | ok |
| 66 | Egg roll bowl | 970 | halal | ok; the beef swap (520 g, no oil) is 20 kcal and 2 g protein lower |
| 67 | Dense bean salad | 1301 → 1104 | halal | fixed: no salt in the dressing (beans, cheese and mustard bring it) |
| 68 | Freezer burrito | 1050 | check | ok; 11 g saturated fat, see below |
| 69 | Burger bowl | 1222 → 1030 | halal | fixed: 2 g salt instead of 3 g, on the potatoes and in the beef |
| 70 | Honey sesame chicken | 1152 | halal | ok |
| 71 | Peanut noodles | 1192 | halal | ok; cold start, 8 min simmer and 5 min rest are enough for 120 g fillets, with the cut test |
| 72 | Banh mi beef bowl | 1291 → 1082 | halal | fixed: 2 tbsp soy (32 g) instead of 2½; pickle salt halved |
| 73 | Peri-peri chicken rice | 1353 → 1053 | halal | fixed: half a stock cube |
| 74 | Halal-cart chicken | 1566 → 1163 | halal | fixed: half a cube; no salt in the white sauce |
| 75 | Butter chicken | 1342 → 1148 | halal | fixed: salt 8 → 6 g; cream tip; honest line on freezing yogurt |
| 76 | Cottage pie | 1487 → 1185 | halal | fixed: half a cube |
| 77 | Chicken enchiladas | 1576 → 1286 | check | fixed: salt 4 → 1 g. Wraps, cheese, beans and tomato alone bring about 1,060 mg |
| 78 | White chicken chilli | 1525 → 1223 | halal | fixed: half a cube; taste with lime before salt. Readers call it bland, so 3 g salt stays |
| 79 | Beef stroganoff | 1428 → 1133 | halal | fixed: half a cube; honest line on freezing yogurt |
| 80 | Cajun chicken pasta | 1351 → 1055 | halal | fixed: half a cube |
| 81 | Lentils with chicken | 897 | halal | ok |
| 82 | Salmon fish cakes | 1271 → 1081 | halal | fixed: no added salt (tinned salmon). The 5 min rest only stops the egg from setting; the bake and the "no wet egg" check make it safe |
| 83 | Rolled döner pita | 1292 → 1096 | halal | fixed: meat salt 7 → 5 g. 25 min at 220 °C and the check of the inner folds are right; paper must be marked for 220 °C, as the sheet says |
| 84 | Blended baked oats | 318 | halal | ok |
| 86 | Yogurt bagel and eggs | about 770 | halal | ok; the calculator gives no sodium, because our atta flour has no value |
| 87 | Oat peanut bites | 45 | halal | fixed: internal words out of the storage text; 3 days / 2 months is stricter than the published cooks |
| 88 | Soy eggs and edamame | 1011 | halal | open doubt: all the soy is counted, see below |
| 89 | Buffalo chicken dip | 595 | halal | ok |

## Halal

- **77 and 68 stay `check`:** wheat wraps list E-471 or E-422 with no origin, as in sheet 63 and the wrap record.
- **80 and 89 are `halal`:** cream cheese labels list milk, cream, salt and gums (Philadelphia read again today: "origen vegetal y alga"); the grated mix has microbial coagulant, as in sheets 57, 60 and 64.
- **Soy sauce (65, 66, 70, 71, 72, 88):** halal only with a halal-certified bottle, same wording as sheets 49 and 51.
- **Cooking cream has its own record since this review, `es-nata-cocinar`, and it is `check`;** `intl-cream-cooking` is now only the 35 % cream, `halal` with a reason (`research/everyday/spec-yusuf.mjs`). Open Food Facts labels read 2026-12-25:
  - Cooking cream, all five list E-471 with no origin: Hacendado 8480000101990, Puleva 84117830, Kaiku 8410981992348, Alteza 8480024648006, Président 3155250329115.
  - Whipping cream 35 %, none of six lists it: Hacendado 8480000102751, Milbona 4056489355212 and 20578572, Alipende 8421691672734, Carrefour 8431876251678, El Corte Inglés 8433329109390.
- Other creams unchanged: spray cream `check` (E-472b), sour cream `halal` (one Spanish label read, Carrefour 3560071175115: cream and cultures). No sheet uses the `cream` ingredient, so it needs no label note.

## Open doubts

1. **75 and 79, frozen yogurt sauce:** safe, but it may turn grainy (University of Missouri Extension GH1501: milk sauces may curdle or separate). 79 freezes one portion of four. 75 freezes three because of the rice, so it has a tip: stir the second yogurt in on the night.
2. **88:** no published figure for how much soy an egg takes up (web and PubMed searched). If the salt spread evenly through all the water, about 60 % could go into the eggs: about 650 mg, not 1,011. The app keeps the high number.
3. **68:** 11 g saturated fat (beef, cheese, wrap), about half of a day's 22 g on 2,000 kcal. 160 g cheese instead of 200 g saves only 1 g, so I left it.
4. Cooking cream had shared the 35 % cream's record, at about twice its calories. Closed the same day: `es-nata-cocinar`, 194 kcal per 100 g (Puleva 18 %, the middle of the five labels).
