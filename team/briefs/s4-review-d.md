# Sprint 4, review D: Yusuf's third food wave (52 foods, 2026-12-24)

**Spec:** `research/everyday/spec-yusuf2.mjs`. Recipe sheets: `research/recipes/{med,pk}-*.md` that are new in `git status`.
**How:** the same rules, limits and output as `team/briefs/s4-review-c.md`: fix what is wrong yourself, stamp every id in
`research/review/reviewed.mjs` (new block "Sprint 4, Yusuf wave 3"), write `research/review/sprint4-d.md` in the format of `sprint4-b.md`.
Skip that brief's parts about halal rulings on tortilla de patatas and bocadillo, chutneys and existing portions: a colleague has them.

**Look hardest at**
- Ferrero Rocher 584 kcal: most labels print 603. Use the real label; if the group's 600 cap is the only obstacle, raise the cap for
  chocolate in `research/check-foods.mjs` with a comment. Twix and Ferrero: does the label list anything that needs "check"?
- Potato wedges 197 (stand-in for home fries), Kabuli pulao 210, zinger roll 311, chole bhature 240, pav bhaji 155 (assumed weights and oil).
- Milk powder: is it whole? Say so in the name. Textured soy 361 with 8.8 g fat: defatted soy has about 1 to 3 g; check the label.
- Corned beef 251: is that the tinned kind sold here? Tinned beef from Brazil in halal shops is usually labelled halal.
- Malai kofta: meat balls or the paneer and potato kind? The name must say which.
- Cinnamon roll 452 with 26.6 g fat; dolma 168; kunafa 342; panjiri 508; cheese quiche 365 against spinach quiche 299.
- Groups chosen only to pass a range (dolma in fastfood, cheese quiche in biscuit-bakery, sun-dried tomatoes in condiment): put them in the
  group a person expects and widen the range with a reason, if that is what it takes.
