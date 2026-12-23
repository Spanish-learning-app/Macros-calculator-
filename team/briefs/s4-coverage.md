# Sprint 4: the cross-test wave (Boss, 2026-12-23)

> "Cross test this app all together and check for every missing thing. If there is anything you think
> should be updated, should be managed well, do it."

## What Omar's cross-test found first

- **201 of 295 everyday searches find nothing** (strawberries, chocolate, crisps, cauliflower, plain tea,
  Coke Zero, oat milk, döner, sushi, lamb chops). Nobody had ever measured coverage (MISTAKES M-18).
- **No way to save your own food from a label.** `customFoods` is in the stored data, export and import
  since Sprint 1, and no screen creates one. Quick add is one-off only.
- Step times are still not tappable timers (Mariam asked twice).
- Backups are copy-paste text only, and nothing reminds you.

## A. Coverage: Javier and Zainab (Sonnet), data only

`research/everyday/build.mjs` does the work: read its header, then add lines to **your own spec file**
(`spec-javier.mjs` or `spec-zainab.mjs`). Never type nutrient numbers for a table food. Look ids up with
`node research/usda.mjs search <words>` (SR Legacy, Foundation, FNDDS; the index is already built).
Portions: `research/cache/usda/{sr_legacy,fndds}/*/food_portion.csv`, or a cited label.
Packets: `research/javier/off.sh get <barcode>`.

Rules that matter most:
1. **The exact food first.** Raw is raw, cooked is cooked: say which in `state`. Prefer what the Boss eats
   (cooked vegetables as eaten, plus raw where people eat it raw).
2. **Search words.** Aliases in English, Spanish, Catalan and Roman Urdu, singular and plural, brand words
   people use ("Lay's", "Nocilla"). Check `grep` first: no alias may steal another food's exact name.
3. **Halal honesty** (docs/NUTRITION.md §4.6): gelatine, rennet, E-471, bakery fat, mirin or wine of unstated
   origin = `['check', reason]`. Traditional polvorones and mantecados are made with lard = `not-halal`, with
   the reason. Meat uses the same "Assumes halal meat…" reason the existing records use. No pork, no alcohol foods.
4. **Servings people use**: a piece, a glass, a handful. Not only "100 g". The first serving is the default.
5. Energy check, gates and kcal ranges must pass: `node research/everyday/build.mjs && node research/check-foods.mjs`.
6. `shortName` (`short`) when the name is longer than 22 characters.

**Done =** every line of your part of `research/everyday/coverage.mjs` has an expected food id that search puts
in the top 3, and the check passes with 0 fail, 0 warnings.

## B. App: Lena (Opus)

See the task list in her prompt: My foods, tappable timers, backup file and reminder, and removing `templates.js`.

## C. Then

Ayesha reviews every new record. Kenji tests. Mariam, Bilal and Nasreen cross-test the whole new build.
Omar taps through it, runs the orphan check, republishes and reports.
