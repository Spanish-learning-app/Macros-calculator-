# The last batch (Meeting 007, 2026-12-25)

The Boss lives in Barcelona, eats halal, shops at Mercadona and similar shops, and likes Pakistani food. These are the last foods we add on our own.
Reach: every number here lands in the app through the build. No food goes in on a guess; a second person reviews everything.

**How:** read `team/MISTAKES.md` (standing rules), the header of `research/everyday/build.mjs` (the format), and `research/everyday/spec-omar.mjs` or
`spec-omar-pk.mjs` as an example. USDA lookups: `research/usda.mjs` (`node research/usda.mjs` shows its use). Labels: Open Food Facts by barcode. Recipes: at least two published pages you
opened yourself; compare your kcal a portion with theirs and say so in `why`. Sum check: kcal must fit protein, carbs and fat.
Build and check: `node research/everyday/build.mjs && node research/check-foods.mjs` → 0 fail, 0 warnings (G19 "awaiting review" is expected).
If the build breaks on the other person's file, wait half a minute and run it again. Do not stamp reviews, do not commit, do not touch `app/ui` or `app/core`.
For each food: English name first with the local name in brackets, a short name, aliases people type (English, Spanish, Catalan, Roman Urdu, common misspellings), Urdu name for
`pk-`, the portion people really eat first, a larger one when that is usual, an honest halal status and reason, and a one-line note only when it helps.

## Zainab: `research/everyday/spec-last-pk.mjs` (ids `pk-`)
Everyday home chai (half milk, half water, 0, 1 and 2 teaspoons of sugar as separate records like doodh patti, same family idea) · chicken yakhni (broth as drunk, with a note for when the meat is eaten) ·
keema matar · mutton korma (goat or lamb, home) · chicken boti (plain, grilled) · chana chawal (home plate) · bhunay chanay (roasted chickpeas) · banana shake (home, milk and sugar) ·
mango lassi · namkeen lassi · isabgol (psyllium husk, 1 teaspoon and 1 tablespoon; carbohydrate and fibre honestly split).

## Javier: `research/everyday/spec-last-es.mjs` (ids `es-`, `intl-`)
Pasta with tomato sauce (plate, tomate frito or home sauce, no meat) · café con leche with oat drink · seafood paella (paella de marisco) · arroz a la cubana (rice, tomato, fried egg; say what is in it) ·
supermarket pizza: margherita and one with tuna (by label, half and whole) · palmera de chocolate (label, shop size) · churros with drinking chocolate (a cup of chocolate a la taza as its own record, plus the plate) ·
ready protein drink sold in Spain (label, bottle) · creatine (0 kcal, 5 g; clear that it is only a tick) · egg white of one egg, cooked, if no record says that yet.

## Yusuf: numbers and portions that exist already
Ten home dishes eaten most (all grade C): masoor daal, moong daal, chicken salan, paratha, chicken biryani, desi omelette, aloo gosht, keema (`research/zainab/`), tostada con aceite and tortilla de patatas
(`research/javier/build.mjs`). For each: compare kcal, fat and the cooked weight with at least two more independent sources (food tables such as IFCT, CoFID, USDA survey; published recipes with nutrition). Change a number only when the
evidence is clear, never to look busy; the kam-tel versions follow from the home ones. Omar already checked daal: its extra kcal over plain lentils is the tarka oil.
Portions to add, with a source for the weight: a large (dhaba) chapli kebab, a large dhaba paratha, a full plate of biryani (home and restaurant). Rebuild with the owner's script
(`node research/zainab/build.mjs`, `node research/javier/build.mjs`). Meal-prep recipes and weekly plans use some of these records: run `npm test` at the end; if a number moves a plan or a test, say so.
Write `team/feedback/s4-ten-dishes.md` (at most 40 lines): dish, our kcal, what the sources say, verdict, change.
