# Sprint 4 test: Bilal Ahmed (customer lead, power user)

Frozen copy on port 4185, 390x844 and 1280x800, Europe/Madrid. Screenshots are in
`/tmp/claude-0/s/503069198084/scratchpad/bilal/` (file names below). Nothing was fixed or committed.

**Score: 6 / 10.** The sums are right and the desi food is good, but two faults can lose or change my history.

| # | What I did | What I saw | What I expected | Screenshot | Grade |
|---|---|---|---|---|---|
| 1 | Two tabs on Day. Tab B: Dinner > add Banana. Tab A (opened earlier): Lunch > add Roti. Reload | Banana is gone. Tab A never showed it | Both kept | 29-twotabs.png | must-fix |
| 2 | Log 1.5 boxes of my karahi recipe on Tue 22 (814 kcal). Prep > recipe > cooking oil 40 > 80 g > Save recipe. Open Tue 22 | Old day now says 947 kcal. Same on Wed 23 in the other direction (947 > 814). No warning | Past entries keep what I ate; new numbers apply from now | 20-old-entry.png, 23-past-after.png | must-fix |
| 3 | Load the app, go offline, tap Week, Prep, Profile, Data | "The week screen is coming in Sprint 1." (same for the others). Offline reload fails completely | Screens work, or at least an honest "you are offline" | 31-offline-data.png | must-fix (the text); offline reload should-fix |
| 4 | Set up 31 m, 84 kg, 178 cm, Active + weights; read set-up result, Profile and About | Only "a good guess from your answers". No BMR, daily burn, activity factor, deficit/surplus or protein g/kg | A "how we got this": BMR 1803, x1.55 = 2794, -550 for 0.5 kg/wk, protein x g/kg | 06-result.png, 04-Lose.png | should-fix |
| 5 | Add to Lunch > search roti > open the food card > phone Back | The add sheet underneath closes first; the card stays floating. Second Back leaves Day for Week | Back closes the top card, then the sheet | 30-back1.png | should-fix |
| 6 | Desktop, keyboard only: Enter on "Add to Lunch", close with Esc or Done; Delete an entry; press Undo | Focus falls to the page body every time (the big "Add food" button does return it) | Focus returns to the button or the row | 40-deleted.png, 41-undone.png | should-fix |
| 7 | Search "chkn breast", "chkn", "egs", "onion raw", "tomato raw" | Nothing found ("chiken brest" and "chicken thigh raw" work) | Chicken breast, egg, onion, tomato | - | should-fix |
| 8 | Search "2 roti", "roti 2", "2 anday", "eggs 3", "roti x2" | "2 roti" gives four freezer dinners; the rest give nothing | Roti / egg with the quantity filled in | 09-search.png (plain roti) | should-fix |
| 9 | Quick add with kcal 1e9, 1000000000, 99999 | All accepted; header reads "2000098112 kcal over". (-5, abc, emoji, empty are refused) | A sensible limit, as the food card refuses 1e9 | 27-hard.png | should-fix |
| 10 | Ramadan on; at 03:30 on 8 Feb and again 9 Feb 2027 tap Add food | "Add to Snacks", counted on the previous day (day runs until 04:00) | Sehri for the fast that is about to start | 37-sehri-0330.png | should-fix |
| 11 | Search "KFC zinger", "Big Mac", "McChicken", "McDonalds", "Dominos pizza", "gatorade", "5% mince" | Nothing found (plain "zinger" works) | Chain items, or at least a generic burger/mince suggestion | - | should-fix |
| 12 | Leave Day open across 04:00, then Add food (twice) | Header still says "Today Wed 23"; sheet says "Counts for Yesterday"; header jumps to Thu only after closing | Screen rolls over by itself | - | nice |
| 13 | Food card: 100000 g rice, or quantity 99999 | Accepted (117,000 kcal) | A limit or "are you sure?" | 28-grams.png | nice |
| 14 | Ramadan day, look at Day | The same water tip appears twice on one screen (under Iftar and After taraweeh) | Once | 36-ram-day.png | nice |
| 15 | Recipe in "Family pot" mode | No "weight after cooking" box, only a katori count (Boxes and 1 dish have it) | Weigh the pot here too | 16a.png | nice |

## Checked and passed
- Maths: maintain 2790, cut 0.5 kg/wk 2240, gain 0.25 kg/wk 3070; fat 30%, carbs as the remainder, fibre 14 g per 1000 kcal. Protein 162 / 130 / 146 g.
- Full day with 1.5 katori, 1/4 (typed "0,25"), 137 g and 2.5 eggs: rows 160+507+31+475+25+179 = 1377 = Day = Week; protein, fat and fibre agree.
- 8-ingredient karahi: 2525 kcal, 201 g protein, correct; 1.5 boxes = 947. Saved meal saves and logs.
- Weight: 11 entries over 3 weeks, flat trend found, offers 2240 > 2140; applying it gives carbs 204 g.
- Ramadan: 8 Feb to 9 Mar, Barcelona 06:22 / 18:16 on day 1 and the table look right; slots correct.
- Backup: file save, Merge and Replace in fresh browsers (recipe included), broken, wrong and newer files refused in plain words.
- HTML and 200-letter names are safe; a double tap adds once. Per-100 g numbers of about 90 searches were believable.
- Speed: yesterday's breakfast 2 taps (MyFitnessPal about the same), repeat lunch 3, new food 3 plus typing.

## What worked
The desi list with katori and roti sizes, Urdu names and per-food sources beats MyFitnessPal's user-entered mess, and the numbers add up.
Backup/restore and the cautious weight-trend suggestion are clear and well done.

## What the big apps do that Katori truly lacks
1. Barcode scanning (I can only type a label in).
2. Branded and restaurant foods (McDonald's, KFC, drinks, protein brands).
3. Sync across devices, with steps/watch/smart-scale import; my data lives in one browser.
