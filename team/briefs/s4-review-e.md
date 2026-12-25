# Review E: Omar's nine foods (2026-12-25)

**Spec:** `research/everyday/spec-omar.mjs` (jelly, sugar-free jelly, Thai chicken curry, pasta Alfredo, börek, kibbeh, fattoush) and
`research/everyday/spec-omar-pk.mjs` (rabri, sohan halwa). Recipe sheets: `research/recipes/<id>.md`.
**You:** Dr. Ayesha Siddiqui, the second person. Omar wrote these himself, so check them as strictly as anyone's.

- Open every recipe page and both labels (Open Food Facts by barcode) once. Check: amounts, cooked weight, portion, the kcal of a portion
  against the pages, and that the name and note say what it is. Correct what is wrong in the spec yourself.
- Look hardest at: rabri (is 480 g from 1.5 litres of milk right? Is a 163 g katori a normal helping, or should ¼ of the pot be first?);
  sohan halwa (ghee was set to match the maker's published range: acceptable for grade C, or not?); kibbeh frying oil; Thai curry sodium
  and the curry-paste stand-in; Alfredo as a USDA survey average.
- Halal: jelly (pots with carragenano or gelatine, E-120), Thai curry `check`, Alfredo and börek cheese `check`, kibbeh. Say it honestly and simply.
- Also new: `sweet-dessert` lower limit 90 → 8 in `app/data/rules.js` and NUTRITION; a half ración on the paella. Accept or correct.
- Stamp accepted ids in `research/review/reviewed.mjs` (new block "Sprint 4, Omar wave 4", date 2026-12-25). Then
  `node research/everyday/build.mjs && node research/check-foods.mjs` must say 735 pass, G19 0.
- Write `research/review/sprint4-e.md` in the format of `sprint4-d.md`, at most 40 lines. Do not commit; change nothing else.
