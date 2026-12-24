# Review C: Sprint 4, the second food wave (Dr. Ayesha Siddiqui)

**Date:** 2026-12-24. **Specs:** `research/everyday/spec-zainab2.mjs` (29), `research/everyday/spec-javier2.mjs` (56). **Ledger:** `research/review/reviewed.mjs`, block "Sprint 4, review C".
Labels were read on Open Food Facts (OFF) on 2026-12-24. kcal are per 100 g, old to new.

**Result:** 85 records reviewed: 52 passed unchanged, 33 corrected (9 with new numbers, 2 with new sodium only), 0 removed. 3 records added. The two chutneys passed. 7 older Spanish records changed (portions and halal reasons).

## New numbers (9) and sodium (3)

| Id | kcal | Why | New source |
|---|---|---|---|
| med-tiramisu | 353 → 256 | The survey dish is 35 % cream cheese; shop ones in Spain are not. CoFID 12-476 has 244 | OFF 8008207003086 Hacendado |
| intl-margarine | 713 → 540 | An 80 % fat American stick; Spanish margarines have 59 to 60 % fat, 531 to 544 kcal | OFF 8480000201966 Hacendado |
| intl-waffle | 373 → 453 | An American batter waffle; a Spanish gofre is sugared and has 410 to 484. Portion 75 → 55 g (Dia label) | OFF 8431876171099 Carrefour |
| pk-rasgulla | 186 → 242 | The recipe had 7.3 g fat and too little syrup; six other tins have 242 to 313. Piece 35 → 50 g (Royal, Bikaji labels) | OFF 8904063210029 Haldiram's |
| intl-whipped-cream | 257 → 306 | Spanish spray cans have 303 to 313 | OFF 8480017635686 Dia |
| med-baklava | 440 → 456 | Carbs 35 → 54 g: the survey dish has too little syrup | CoFID 11-842, seven shop samples |
| intl-chocolate-mousse | 179 → 178 | Old label had no ingredient list. Fat 3.8 → 6.7 g. Pot 65 → 70 g (UCM). `vegetarian` tag removed: gelatine | OFF 8480000683502 Hacendado |
| med-lahmacun | 248 → 247 | The recipe had no salt (sodium 12 → 560 mg). Piece 120 → 180 g, so one is 445 kcal, not 298 | OFF 4031759626605 Kaliavi |
| pk-sugarcane-juice | 58 → 58 | Now a real value, not sugar and water: carbs 15.1 → 13.1 g | IFCT 2017 I002 |
| pk-kalakand | 429, same | Sodium 454 → 113 mg: the stand-in cheese is salted, paneer is not | Paneer sodium 22 mg (pk-paneer label) |
| pk-matar-paneer | 145, same | Sodium 411 → 256 mg, same reason | as above |
| pk-palak-paneer (older) | same | Sodium 452 → 282 mg, same reason | as above |

## Halal

| Id | Old → new | Why |
|---|---|---|
| med-tiramisu | check → not-halal | Hacendado, Dhul and Consum list marsala; Dia and Reina state 1.85 % alcohol. Never suggested |
| es-pan-tostado-blanco, es-pan-tostado-integral, intl-french-toast | halal → check | Sliced bread usually lists E-471/E-472e; same answer as intl-bread-white |
| pk-chicken-manchurian, pk-chicken-corn-soup, pk-egg-fried-rice | halal → check | Soy sauce: trace of alcohol from brewing (NUTRITION §4.6) |
| intl-kitkat | halal → check | Label lists whey, rennet not stated; same answer as es-crema-calabacin-brik |
| es-caldo-pollo | check, new reason | Names the brand with pork fat: Gallina Blanca |
| intl-gyoza-chicken | check, new reason | Names Hacendado (mirin) and Dia (mirin and sake) as not halal |
| es-salchichas-pollo-pavo | check, new reason | Warns that plain salchichas are usually pork |
| intl-apple-pie, intl-margarine, intl-waffle, intl-whipped-cream, intl-chocolate-mousse, med-lahmacun | check, new reason | Each names what its own label lists (glycerine, E471, E-472b, gelatine) |
| es-tortilla-de-patatas, es-bocadillo-de-tortilla (Mariam) | halal, reason added | The dish itself has no doubtful ingredient. The reason says to ask in a bar: chorizo or ham inside, shared pan |
| es-bocadillo-de-atun (Mariam) | halal, reason added | Same; board and knife may be shared with ham |

## Portions

| Id | Default, old → new | Weight from |
|---|---|---|
| es-paella-de-pollo | katori 166 g → 1 ración 461 g | a quarter of the recipe |
| es-gazpacho | katori 206 g → 1 glass (250 ml) 257.5 g | volume |
| es-lentejas | katori 200 g → 1 plato 420 g | OFF 8480000261014 label portion |
| es-garbanzos-con-espinacas | katori 200 g → 1 plato 300 g | OFF 7613034665706 label portion |
| es-ensalada-mixta | katori 83 g → 1 plato 250 g | UCM: 200 to 250 g fresh vegetables a ración |
| pk-chicken-corn-soup | katori 200 g → 1 bowl 250 g | 250 ml, as the packet soups |
| intl-ravioli-cheese | 250 g (assumed) → 160 g | USDA survey portion; 250 g kept as large |
| intl-onion-rings | 90 g → 10 rings 65 g | USDA: 18 rings weigh 117 g (6.5 g each, not 11) |
| intl-quesadilla-cheese | 130 → 120 g | USDA survey |
| intl-double-cheeseburger | 165 → 155 g | USDA 173319 |
| intl-hash-brown | 55 → 53 g | USDA 173273 |
| es-pan-tostado-integral | slice 30 → 25 g | USDA 172689 |

## Names and other fields

- intl-double-cheeseburger: `big mac`, `bigmac`, `whopper` removed (they gave 465 kcal for burgers of 508 and 649); `cheeseburger` added.
- intl-french-toast: `torrija` words moved to es-torrija; `tostada francesa` added.
- intl-tea-herbal: `qehwa` removed (it is intl-tea-green). intl-iced-tea-lemon: `lipton` → `lipton ice tea`; intl-tea-black gets `lipton`, `yellow label`.
- pk-anda-shami-burger, pk-egg-fried-rice: Urdu انڈہ → انڈا, as in the rest of the app. pk-makai-roti: serving now "ایک مکئی کی روٹی".
- pk-keema-naan: tag `contains-egg` added. es-pepinillos: sugars, saturated fat and salt added from the label.
- Build: `research/everyday/build.mjs` can now read IFCT and CoFID rows, and correct one table value in a recipe line. Recipe sheets of rasgulla, sugarcane juice and lahmacun deleted (no longer recipes).

## Added (3; 2 taken out again by Omar), written and checked by the same person

- intl-big-mac, 232 kcal, 219 g = 508 kcal: CoFID 19-493, weight USDA 170720.
- intl-whopper, 223 kcal, 291 g = 649 kcal: CoFID 19-514, weight USDA 170727.
- **Not in the app:** Big Mac and Whopper, by DECISIONS 2026-12-24 (no chain meat we cannot confirm as halal). The figures above are kept for the record.
- es-torrija, 284 kcal, 112.5 g = 320 kcal: OFF 8402001030789 Hacendado; other brands 240 to 305.

## Passes

52 unchanged. The doubtful ones: keema samosa 334 (CoFID meat samosa 272 to 379), anda shami burger 222 (equals its parts), kalakand 429 (Haldiram's 429), labneh 154 (Lebanese type 134 to 163), gyoza 169 (labels 145 to 202), French toast 273 (as French toast). Green chutney 28 and imli chutney 209 (Kissan label 213) stand.

## Open

- es-paella-de-pollo: a quarter of our recipe is 461 g and 793 kcal, a big plate. The number is right for the recipe; a cited restaurant ración would be better.
- No ingredient list on record: es-torrija, es-escalivada, med-labneh.
- Fibre is not on the lahmacun label, so 0 is used; it is really about 2 g.
