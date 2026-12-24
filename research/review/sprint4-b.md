# Review: Sprint 4, Yusuf's everyday foods (second reader for Dr. Ayesha Siddiqui)

**Date:** 2026-12-24. **Spec:** `research/everyday/spec-yusuf.mjs`. **Ledger:** `research/review/reviewed.mjs`, block "Sprint 4, Yusuf".
Labels were read on Open Food Facts (OFF) on 2026-12-23. kcal are per 100 g, old to new.

**Result:** 101 records reviewed: 69 passed unchanged, 32 corrected (18 with new numbers), 0 removed. 2 chutneys added.

## New numbers (18)

| Id | kcal | Why | New source |
|---|---|---|---|
| es-churros | 419 → 386 | The survey "Churros" is 98 % glazed doughnut. Portion was 45 g (mini churros) | OFF 8480000244031 Hacendado Porras fritas; 23 g each, 69 g for 3 (Universidad Complutense, weighed samples). `halal`: flour, water, oil, salt |
| intl-calzone | 343 → 253 | The survey calzone is 7 % pork sausage | OFF 8480000635211 Hacendado chicken calzone |
| es-empanada-atun | 207 → 214 | The survey turnover is bread, white fish and cheese sauce, no tuna | OFF 8423975110017 Mendoza (18 % tuna, no wine, no lard, E471); the wine empanada on file has 226 |
| intl-gnocchi | 135 → 146 | The survey gnocchi has 11 % butter and 19 % milk, so a sauce was counted twice | OFF 8001665720373 Rana |
| intl-gummy-sweets | 396 → 343 | The survey sweet is a starch gumdrop with no gelatine | OFF 8426617002510 Haribo Ositos de Oro |
| es-flan | 178 → 136 | The survey flan is American, with evaporated milk | OFF 8480000681492 Hacendado; `halal`, no gelatine listed |
| intl-burrito-chicken | 244 → 209 | The old row was tortilla, chicken and cheese only | USDA FNDDS 2708546, with rice and beans |
| es-bikini | 215 → 273 | The stand-in had no butter and little cheese | Recipe, two pages opened |
| med-shakshuka | 66 → 97 | One cited page could not be opened; the portion had 1 egg | Recipe for 2 with 4 eggs, three pages opened (346 and 372 kcal a portion; ours 340) |
| intl-fish-and-chips | 278 → 269 | One cited page could not be opened; frying oil was recorded as 0 g | Recipe: 180 g cod, 220 g chips; three pages opened |
| intl-poke-bowl | 132 → 134 | Both pages opened and kept; salmon is 113 g a person on both, not 100 g | Same recipe, corrected |
| intl-cake-sponge | 290 → 394 | American fat-free style sponge (2.7 g fat); Spanish bizcocho has 19 g | OFF 8480000839954 Hacendado; `check` names glycerine |
| intl-cream-cheese | 350 → 249 | American cream cheese; "philadelphia" finds this record | OFF 7622210103963 Philadelphia (Spain); `halal`, no rennet or gelatine listed |
| intl-fish-fingers | 277 → 195 | American product; 30 Spanish labels centre on 190 | OFF 8480000631701 Hacendado |
| intl-bagel | 264 → 286 | Spanish label available; weight 75 g, not 90 g | OFF 8480000238436 Hacendado; `halal`, no E471 listed |
| intl-mashed-potato | 89 → 113 | The row was fast-food mash, the record said milk and butter | USDA SR 168555, home-made, milk and butter; group now `curry-veg` |
| es-lubina-cooked | 124 → 168 | A lean wild American bass; Spanish farmed fillets have 5 to 11 g fat raw | Stand-in: farmed trout, USDA SR 173718. Grade A → C |
| es-dorada-cooked | 124 → 211 | Same bass; Spanish dorada labels have 172 kcal and 9.5 g fat raw | Stand-in: pompano, USDA SR 173683 (raw 164 kcal, 9.5 g fat) |

## Other fields (14)

- intl-sushi: the 300 g tray holds 16 pieces, not 12, so 4 pieces are 75 g, not 100 g (OFF 7236560380105).
- es-natillas, es-roscon-de-reyes: tag `vegetarian` removed, the labels list gelatine.
- med-focaccia: `check` → `halal`; the Hacendado label (OFF 8402001031106) lists no animal fat and no E471.
- intl-surimi-sticks: stays `check`, but the reason was mirin and no Spanish label read lists it; now cochineal (E-120, Consum). Egg tag added.
- intl-bread-rye: stays `check`; reason names the Hacendado loaf that lists E-471 and E-472e.
- intl-ice-cream-vanilla: stays `check`; reason names E471, listed by the Hacendado vanilla ice cream.
- intl-instant-noodles: stays `check`; the label lists beef flavouring.
- intl-coleslaw: reason removed, it said nothing useful.
- intl-vinegar: now named "Balsamic vinegar"; the state and note give plain vinegar (20 kcal per 100 ml).
- intl-casein-powder: "unflavoured" removed, the label does not say it.
- med-doner-kebab: note says what the survey dish is (pita, beef and lamb, vegetables, yogurt sauce).
- intl-tempeh, intl-brownie: note says USDA has no fibre figure.

## Added (2), written and checked by the same person

- pk-green-chutney, 28 kcal: recipe, two pages opened.
- pk-imli-chutney, 209 kcal: recipe, two pages opened. Neither page gives a cooked weight for this recipe; it is set to the thickness of a bottled one (Kissan label, 213 kcal). A second look by Ayesha is welcome.

## Passes

69 records passed unchanged: every USDA value matches its row, the ingredient lists of the survey dishes match their names, label kcal agree with the macros, and halal answers follow the shipped cheese, bread and meat records.

## Open

- Plain vinegar cannot ship yet: its energy is acetic acid, which gate G6 does not count (20 kcal against 0 from macros). An exemption is needed in both `research/check-foods.mjs` and `tests/data/_gate.js`.
- Labels without an ingredient list on record: queso semicurado, panellets, sushi, risotto, casein.
