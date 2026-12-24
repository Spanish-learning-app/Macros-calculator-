# Brief: Review C, the second food wave (Ayesha)

**Records:** everything with G19 "awaiting review" in `node research/check-foods.mjs`: Zainab's `research/everyday/spec-zainab2.mjs`
(29) and Javier's `research/everyday/spec-javier2.mjs` (56). Second look at two older records written and stamped by the
same person: green chutney (28 kcal) and imli chutney (209 kcal), in `spec-zainab.mjs`.

**Check each one**
1. The number: is it believable for this food as eaten? Compare with a second source or a near twin already in the app.
   For a survey dish, open its ingredient list (`research/cache/usda/fndds/*/input_food.csv`): M-20, a dish that is not the dish it is named after.
   For a recipe: oil a normal cook uses, cooked weight, bones out.
2. The portion: the default is what one person eats; grams match the label or a cited weight.
3. Halal: honest status; `check` has a reason that tells the reader what to look for.
4. Names: right Urdu, search words that people type, no word that steals a search from a better food.

**Zainab trusts these least:** kalakand 429, sugarcane juice 58 (a stand-in: find a real value), keema samosa 334, rasgulla 186, anda shami burger 222.

**Javier trusts these least:** chocolate mousse 179 (label without ingredients, very low fat), lahmacun about 250 (between two
recipes), French toast 273 (stands in for torrija, which is sweeter), labneh 154 (one brand), gyoza 169 (before the pan oil).
He found pork fat in Gallina Blanca chicken broth, marsala in Hacendado tiramisu, mirin or sake in Hacendado and Dia gyoza: check
that the status and reason of our broth, tiramisu and gyoza tell the reader exactly that.

**Two halal rulings from Mariam's test** (existing records): `tortilla de patatas` and `bocadillo de atún` say plain "Halal". In a bar,
the tortilla can hold chorizo or share a pan. Decide: leave, or `check` with a short reason. Fix in the build that owns the record.

**Portions Mariam found odd** (existing records, `research/javier/build.mjs`): Spanish dishes open on a katori. Make the default
"1 ración" for `es-paella-de-pollo` and "1 glass" for `es-gazpacho` (both servings exist). For `es-lentejas`,
`es-garbanzos-con-espinacas` and `es-ensalada-mixta` add a plate (`1 plato`) as default if you find a cited weight; else leave them.

**Fix what is wrong yourself** in the spec, rebuild (`node research/everyday/build.mjs`), then stamp the ids in
`research/review/reviewed.mjs`. Done: 0 fail, 0 warnings, G19 0, `node --test tests/data/*.test.js` passes.
Write `research/review/sprint4-c.md`: one line per record you changed (old → new, why). Do not commit.
