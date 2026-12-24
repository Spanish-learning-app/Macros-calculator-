# Sprint 4, second food wave (Omar, 2026-12-24)

The testers and a 650-word audit still found everyday foods that Katori does not have. Read
`team/briefs/s4-coverage.md` part A for how `research/everyday/build.mjs` works and the rules for search
words, halal and servings; they all apply. New, from last night's review (MISTAKES M-20):

1. **Know what the dish is made of.** Before you use a USDA survey (FNDDS) row for a dish, read its
   ingredient list: `research/cache/usda/fndds/*/input_food.csv` (`fdc_id` = the dish, `sr_description` or
   `ingred_description`, `gram_weight`). "Paneer" was boiled-down milk and "churros" was glazed doughnut.
   If the list is not the food the name promises, use a Spanish label or a recipe instead.
2. **Open every page you cite.** A recipe needs two pages you really read. Never cite from memory.
3. **Spanish packets first** for anything bought packed: `research/javier/off.sh search <words>` and
   `get <barcode>`. Read the ingredient list for gelatine, E-471/E-472, carmine, rennet, lard, alcohol.
4. Sanity check every number against two similar products before you move on.
5. No pork, no foods with alcohol. A food that is normally made with lard is `not-halal` with the reason.
6. Work in batches of about 12: add, build, `node research/check-foods.mjs`, go on. Put the search words
   people type into your list in `research/everyday/coverage.mjs` (the array that carries your name).

Do not edit `app/core`, `app/ui`, `research/review/reviewed.mjs` or other people's spec files. Aliases for
foods that already exist are Omar's job (`app/data/search-words.js`): report them, do not add them.
Do not commit. Nothing ships before a reviewer has stamped it.

## Javier: `research/everyday/spec-javier2.mjs` (ids `intl-`, `es-`, `med-`)

- **Sweet and packed:** chocolate sandwich biscuit (Oreo type), wafer bar (KitKat type), caramel and peanut
  bar (Snickers type), Kinder Bueno, digestive biscuit, white chocolate, apple pie, tiramisu (check for
  alcohol and gelatine), chocolate mousse pot, protein pudding (Hacendado "pudding proteínas"), cuajada, palmera,
  baklava.
- **Eggs and breakfast:** scrambled eggs (huevos revueltos), French omelette (tortilla francesa), toast from
  white and from wholemeal bread (pan tostado), pancakes or crêpe, waffle, torrija or French toast.
- **Drinks:** herbal tea (infusión: manzanilla, poleo menta), iced lemon tea bottle (Nestea type), isotonic
  drink (Aquarius type), pineapple juice, tomato juice.
- **Savoury Spain:** chicken broth carton (caldo), white beans in a jar (alubias blancas), baked beans in
  tomato, corn cakes (tortitas de maíz), ensaladilla rusa (alias potato salad), escalivada, roasted chestnuts,
  mixed berries, frozen (frutos rojos; aliases blackberries, moras), pickled gherkins, smoked salmon, sole,
  cuttlefish (sepia a la plancha), swordfish (emperador), turkey or chicken sausages (salchichas), veggie
  burger, sweet potato fries, onion rings, hash brown, cheese ravioli or tortellini, cheese quesadilla,
  chicken dumplings (gyoza), double cheeseburger from a fast-food chain (alias big mac, whopper), lahmacun, labneh,
  baba ganoush.
- **Kitchen:** coconut milk (tin), margarine, condensed milk, whipped cream, white wheat flour, cornflour.

## Zainab: `research/everyday/spec-zainab2.mjs` (ids `pk-`)

beef biryani, mutton biryani only if its numbers really differ (else alias), daal gosht, palak gosht, aloo keema,
mixed sabzi, kala chana salan, aloo ki bhujia, matar paneer, chicken tikka masala, egg fried rice (desi
Chinese), chicken manchurian, chicken corn soup, keema samosa, chicken samosa only if it differs, anda shami
burger, shawarma with fries only if it differs from `med-chicken-shawarma`, garlic naan, cheese naan, keema naan,
missi roti, makai roti, aloo tikki, masala dosa, rasgulla, kalakand, fruit custard, phirni only if it differs
from `pk-kheer`, sugarcane juice (ganne ka ras), badam milk, sattu drink, besan (dry), suji (dry).
