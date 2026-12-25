# Review F: the last batch (2026-12-25)

**Specs:** `research/everyday/spec-last-pk.mjs` (Zainab, 13 records) and `spec-last-es.mjs` (Javier, 11 records). Sheets: `research/recipes/<id>.md`.
**You:** Dr. Ayesha Siddiqui, the second person. Check them as strictly as anyone's. `team/MISTAKES.md` standing rules apply.

- Open every recipe page and label (Open Food Facts by barcode) once. Check amounts, cooked weight, portion, the kcal of a portion against the pages, and that name, short name
  and note say what it is to a beginner. Correct what is wrong in the spec yourself; say what you changed.
- Look hardest at: **mutton korma** (194 kcal per 100 g is far below both pages, 347 against 550 and 463 against 606 a portion: is the meat, the oil or the cooked weight right?);
  **chicken yakhni** (a stand-in: 36 kcal per 100 g, 90 a mug; what do published yakhni and bone-broth figures say?); **keema matar** (237 per 100 g, higher than plain keema at 236 although peas are lean:
  is that right?); chicken boti (30 g a piece, oil); chana chawal plate split; banana shake and mango lassi sugar; paella, pasta sauce and arroz a la cubana (cooked weights, oil); café con leche with oat drink (1 to 2);
  churros plate; isabgol (190 kcal per 100 g with 88 g fibre: is the energy of the fibre counted the way the other records do?); creatine as a food record with 0 kcal.
- Yusuf changes some home dishes at the same time (`research/zainab`, `research/javier`); leave those files alone. His changed records are reviewed after this.
- Halal: seafood paella (wine), pizzas (rennet), chocolate palmera (lard in some), protein drink, shop chickpeas. Say it honestly and simply.
- Stamp accepted ids in `research/review/reviewed.mjs` (new block "Last batch, Zainab" and "Last batch, Javier", date 2026-12-25). Then
  `node research/everyday/build.mjs && node research/check-foods.mjs` must give 0 fail, and 0 awaiting review for these 24.
- Write `research/review/last-batch.md` in the format of `sprint4-e.md`, at most 50 lines. Do not commit; change nothing else.
