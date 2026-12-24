# Sprint 4: Mariam (customer tester)

**Score: 7/10.** Halal advice, meal prep and backup are very good. The Week average is not true, and I cannot find plain white rice in Spanish.

Phone 360x740, Europe/Madrid, frozen copy on port 4185. Profile: 28 F, 62 kg, 165 cm, lightly active, weights, gain 0.25 kg/week. Targets 2130 kcal, 112 g protein: believable. Screenshots are in `/tmp/claude-0/s/503069198084/scratchpad/mariam/`.

| # | what I did | what I saw | what I expected | screenshot | severity |
|---|---|---|---|---|---|
| 1 | Week, after logging today and planning boxes (28 Dec). Same on 21-27 Dec after Copy yesterday without ticking | "Average of 4 days (3 only planned so far): 684 kcal". Planned and future food is averaged with what I ate. 21-27 Dec: 1697 kcal includes a day I never ticked | Average of eaten food on past and current days only | 64-week-avg.png, 44b-week.png | must-fix |
| 2 | Add food, search "arroz", then "arroz blanco" | "arroz": chicken fried rice, risotto, brown rice, rice pudding first; no plain white rice anywhere. "arroz blanco": Nothing found ("chawal" finds it) | Plain white rice first for both | 60-arroz.png, 70-fresh-arroz.png | must-fix |
| 3 | Search everyday words | Nothing found: "huevos revueltos", "tortilla francesa", "gelatina" (also "gelatine"), "skyr hacendado" ("skyr" works), "mix frutos secos", "infusion", "cuajada", "hojaldre", "tortitas de maiz" | A result, or at least the plain food | 60-arroz.png (same empty state) | should-fix |
| 4 | Search "jamon de pavo", "jamon cocido" | Only "Katori has no pork or alcohol foods". Turkey slices exist but only under "fiambre de pavo" | Turkey slices | 63-jamon.png | should-fix |
| 5 | Search "pollo", "huevo", "caldo" on a fresh app | First: fried chicken; raw egg; yakhni pulao box, then calzone (no broth) | Chicken breast; boiled or fried egg; broth or nothing | 70-fresh-pollo.png, -huevo, -caldo | should-fix |
| 6 | Prep, Moroccan couscous, minus to 3 boxes, How to make it, Step by step | List is correctly scaled ("for 3 boxes", carrot 225 g) but says "Amounts are for 4 boxes" under it. Steps keep 4-box grams and ask me to "use ¾ of each amount" | Every number scaled to 3, one label | 23-scale.png, 19-step1.png | should-fix |
| 7 | Cooked chickpea tuna salad Sunday, put a box on Thu 31, then Fri 1 | "past its use-by by then: freeze it, or eat it sooner". The same card says No freezer | "Eat it sooner or cook again" | 28-thu.png, 66-fri.png | should-fix |
| 8 | Day with a frozen box due, normal and 24px text | Banner cut: "Tonight: box 2 out of the..." and at 24px only "Tonight: b..." | Wraps onto two lines | big-day.png, dk-day.png | should-fix |
| 9 | Monday: tap the planned box to heat it | No reheat line on Day or the entry. It is at the bottom of Prep, How to make it | One reheat line on the box | 32-entry.png | should-fix |
| 10 | Halal: tortilla de patatas, bocadillo de atún | Plain "Halal", no note | Short bar note (chorizo/jamón, shared pan) | 54-halal-0.png | nice |
| 11 | Search "mandarina"; open Spanish dishes | "Kinnow (mandarin)"; paella, lentejas, ensalada in katori | Mandarina; plato or ración | 14-prep.png | nice |
| 12 | Label food with no serving | "1 100 g = 100 g", "½ × 100 g" | "100 g", "50 g" | 35-after2.png | nice |
| 13 | Day at exactly the fat target | "Fat 0 g over" | "0 g left" | 12-daytop.png | nice |
| 14 | First start | "Build muscle" is not a choice (I used Gain + weights); "Estimate" does not say how the number was worked out; halal is on but not mentioned | A line on how, and on halal | 04-targets.png | nice |

Halal, 10 doubtful foods: gummies, croquetas, cheese, tuna empanada, soy sauce, ice cream, kebab and Doritos give honest, specific, useful "Check" advice. Crisps, fries, tortilla and bocadillo say Halal.

What worked: my own day sum (585+506+260+469 = 1820 kcal, 101 g protein) matched Day and Week; 29 varied lunches, timers, shopping list, edit/delete/undo and reload all held.
Backup, delete all, restore gave identical data (own foods, recipe, prep plan, dark theme); dark mode and 24px were otherwise usable.
