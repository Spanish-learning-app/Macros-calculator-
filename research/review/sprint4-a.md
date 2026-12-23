# Sprint 4 review A: everyday foods (Ayesha, 2026-12-23)

Scope: Javier 74, Zainab 49, plus 11 cooked versions added at Omar's request. All 134 are stamped in `reviewed.mjs`. Nothing was removed.

**How:** a script compared every USDA record with its table row, its water + macros sum, its energy and its portion table (no copying errors). All 16 labels were re-read by barcode on Open Food Facts. For each of the 45 recipes, at least one cited recipe page was opened and its amounts compared; cooked weights and frying-oil uptake stay assumptions.

## Changed: numbers, portions or halal status

- pk-paneer: 299 to 314 kcal, carbs 22.5 to 4.5 g. The USDA survey "paneer" is boiled-down milk with the whey sugar left in. Now the Amul Malai Paneer label (OFF 8901262180016). Default portion 100 g, was a 246 g cup (736 kcal); a cup of cubes is 120 g (Swasthi).
- pk-palak-paneer: 101 to 168 kcal. The USDA survey dish is made with cottage cheese. Now a recipe (Swasthi, RecipeTin Eats) with USDA queso blanco 172224 for the paneer.
- pk-bihari-kebab: 334 to 294 kcal. Oil 150 g was above both references (54 g and about 137 g in the pan); now 95 g, halfway.
- pk-sajji: 260 to 273 kcal, quarter 200 to 160 g. Butter was below Food Fusion's 5 to 6 tbsp; the weight now follows USDA 171450 (half a chicken without bone = 299 g).
- pk-reshmi-kebab: piece 45 to 37 g (Food Fusion: 55 g raw mix each). Halal to check (cheese, rennet).
- pk-bun-kebab, pk-shahi-tukray: halal to check (E-471 and E-472e in soft buns and sliced bread, same as intl-bread-white).
- pk-cake-rusk: piece 35 to 38 g, to match its own "weight ÷ 20".
- intl-crackers: 418 to 462 kcal. US saltines replaced by Hacendado Saladitas (OFF 8402001022722). No longer vegan (milk powder). Alias "tuc" dropped.
- intl-olives: 172 to 145 kcal. USDA 169096 plain green olives; the Hacendado label lists E-631 of unstated origin.
- intl-soda-lemon-lime, intl-horchata, intl-almond-drink, intl-soy-drink, intl-energy-drink-zero: sold by volume, so the label is read as per 100 ml, not per 100 g (a glass was up to 5 % too high; no change for the energy drink).
- intl-raisins (tbsp 10 to 9 g), intl-apricot-dried (4 pieces 30 to 28 g), intl-radish-raw (5 g is a medium radish): match the USDA portions.

## Changed: names, aliases and notes only

- intl-milkshake: said chocolate; the USDA row is "flavors other than chocolate".
- intl-aubergine-cooked, intl-almond-drink, intl-soy-drink, intl-oat-drink, intl-muesli: the name now says without oil, sweetened, no added sugar, or crunchy.
- intl-popcorn, intl-cauliflower-boiled, intl-asparagus-cooked, intl-beetroot-cooked, intl-artichoke-cooked: short name dropped, it hid "air-popped", "boiled" or "cooked".
- Wrong aliases dropped: "prunes" (plum), "khopra" (dried coconut, on fresh), "suizo" (has whipped cream), "pringles" (different product), "butter popcorn"; nectarine had a duplicate.
- intl-soda-orange, intl-soda-lemon-lime, intl-energy-drink, intl-energy-drink-zero, intl-kefir, intl-granola: stay halal, now with the reason (maker's statement or label).
- pk-paya, pk-tinda, pk-aloo-methi, pk-turai, pk-gol-gappay, pk-nimbu-pani, pk-falooda, intl-corn-cob-boiled: honest note added or corrected (nimbu pani said 3 tsp sugar a glass; it is 6).

## Stand-ins: ruling

- Accepted with a note: tinda as bottle gourd (about 12 % of the energy), methi as spinach (4 %), khoya as milk powder (5 %), gur as brown sugar.
- pk-paya kept: 60 g dry gelatine gives 51 g protein for 6 trotters, about half of the dish's protein. No food table with lamb or beef trotters was found, so it stays a rough grade C estimate and the note says so.

## Added (all grade A, USDA SR Legacy)

med-couscous-cooked 169700, med-bulgur-cooked 170287, intl-rice-brown-cooked 169704, intl-pasta-wholewheat-cooked 168910, intl-noodles-rice-cooked 168914, intl-broccoli-boiled 169967, intl-green-beans-boiled 169141, intl-spinach-boiled 168463, intl-courgette-cooked 169292, intl-mushrooms-cooked 169253, intl-onion-sauteed 170004. Instant noodles prepared: not added, Yusuf has intl-ramen-bowl.

## Passed unchanged

78 records: Javier 44, Zainab 34.
