# Sprint 4 re-check of version 6 (Kenji, 2026-12-25)

Frozen copy on http://127.0.0.1:4190, Playwright, 360x740 (Bilal's desktop checks at 1280x800), en-GB, Europe/Madrid.
40 findings checked (Bilal 10, 11 and 15 skipped as decided): **31 fixed, 7 partly, 2 not fixed**.
Not checked: timer sound and vibration, a real phone, the published page itself (only this copy).

| Finding | Result | What I saw |
|---|---|---|
| B1 two tabs | fixed | The older tab showed Banana by itself; Roti and Banana both there after reload. |
| B2 recipe change | fixed | Asks "Change past days too?"; "Keep past days" left Tue 22 (the current day then) as it was and updated the planned Wed 23. |
| B3 offline | partly | Week, Prep, Profile and Data now say "This screen could not load. Check your internet connection." Offline reload still fails completely. |
| B4 how targets are worked out | fixed | "How we worked this out" on the result and Profile: resting burn, factor, deficit, protein g per kg. |
| B5 Back with food card | fixed | First Back closes the card, second closes the sheet; Day stays. |
| B6 keyboard focus | fixed | Esc, Done, Delete and Undo all return focus to "Add to Lunch". |
| B7 short spellings | partly | "chkn breast", "chkn", "onion raw", "tomato raw" work. "egs" still finds nothing. |
| B8 quantity in search | partly | "2 roti", "roti 2", "2 anday", "eggs 3" find foods (anda curry, raw egg first); "roti x2" says nothing found, shows Roti. The quantity is never filled in (card opens at 1). |
| B9 huge quick add | fixed | 1e9, 1000000000, 99999: "That is over 10000 kcal. Check the number." |
| B12 rollover at 04:00 | fixed | Header moved from Wed 23 to Thu 24 by itself; sheet agreed. |
| B13 huge amounts | fixed | 99999 portions and 100000 g: "That is over 10 kg. Check the number." |
| B14 water tip twice | fixed | One water line on a Ramadan day. |
| M1 Week average | fixed | Planned and future food left out, with a note; unticked copy on today stayed out next day too. A copy made into a past day counts as eaten. |
| M2 arroz | fixed | "arroz" and "arroz blanco" give Plain rice first. |
| M3 everyday words | partly | All found (skyr via closest match) except "gelatina" and "gelatine". |
| M4 jamón de pavo / cocido | fixed | Turkey slices, under the pork-free note. |
| M5 pollo, huevo, caldo | partly | Chicken breast and chicken broth now first; "huevo" still gives raw egg first. |
| M6 scaled recipe | partly | New "What you need for 3 boxes" list is right. "Amounts are for 4 boxes... use ¾" stays, and "Before you start" and steps keep 4-box grams. |
| M7 past use-by | fixed | Day: "past use-by, best not to eat"; Prep: eat sooner or make again. No freeze advice. |
| M8 banner cut | fixed | Wraps fully at normal and 24 px (screenshots). |
| M9 reheat line | fixed | Tapping the planned box shows "When you eat it" with microwave time. Nothing on the Day row itself. |
| M10 halal notes | fixed | Tortilla and bocadillo notes warn about chorizo/ham and shared pan or board (under "Source and details"; chip still "Halal"). |
| M11 names, katori | partly | Paella, lentejas, ensalada now in ración/plato. "mandarina" still shows "Kinnow (mandarin)". |
| M12 "1 100 g" | fixed | Preview reads "100 g" and "50 g". |
| M13 "0 g over" | fixed | "0 g left". |
| M14 first start and targets | fixed | "Gain weight or build muscle", how-we-worked-it-out, halal line on the result. |
| N1 timers fill screen | fixed | 24 px, two timers: step area about 336 px (was 153) and readable. |
| N2 "over" cut off | fixed | "66 g over", "23 g over" wrap in full. |
| N3 egg, anda, anday | not fixed | "egg": Egg, whole, raw first. "anda"/"anday": Anda curry first, raw egg 2nd or 3rd. |
| N4 spinach, chawal, chanay | fixed | Boiled spinach, Plain rice, Cholay first. |
| N5 missing Urdu words | fixed | All six find the expected food. |
| N6 "Start again" resets timer | fixed | Under the chips is a disabled "Timer is on". Top "Start again" goes to first page without asking; timers keep running. |
| N7 timer lost on reload | fixed | Both timers still counting after reload. |
| N8 delete food | fixed | "Deleted Zzqb. Undo" inside the sheet. |
| N9 logged without amount | fixed | "Save and add" opens the portion picker first. |
| N10 serving weight unknown | fixed | "Not on the packet? A guess is fine..." |
| N11 timer names | fixed | Names are the step's first words; Add food stays reachable (at 24 px the panel hides much of the page). |
| N12 old error stays | fixed | Message gone after retyping. |
| N13 backup card low | not fixed | After 11 logged days the card starts at about 820 px on a 740 px screen, below all meals. |
| N14 hint cut | fixed | Hint is "1 bar", not cut. |

## New faults met on the way

1. Own food saved with no serving weight offers two identical "100 g" choices. Steps: Add food, search a new name, New food from a label,
   fill kcal and macros per 100 g, leave serving empty, Save and add: the Portion row shows "100 g" twice.
2. The add sheet puts a past-use-by box on a day without saying so. Steps: date 27 Dec, cook 2 boxes of Chickpea and tuna salad,
   open 31 Dec, Add to Lunch, "+" on the salad under meal prep: status only says "Added a box... 1 left". The warning appears after closing.
