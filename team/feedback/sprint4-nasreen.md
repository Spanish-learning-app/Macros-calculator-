# Nasreen: Sprint 4 hands-on test (360x740, Chromium, frozen copy on :4182)

Score: 7/10. Label form, timers and backup are easy to follow. Big text and some searches let me down.
Screenshots are in /tmp/claude-0/s/503069198084/scratchpad/nasreen/

| # | What I did (repeat) | What I saw | What I expected | Screenshot | Level |
|---|---|---|---|---|---|
| 1 | Root font 24px. Prep > 2nd "How to make it" > Step by step > start timer on step 1 and step 2 | Title and two timers fill the screen; only about 2 lines of the step show (153 of 662 px) | I can read the step; timers small or scrolling away | z2.png | must-fix |
| 2 | Root font 24px, Day page with carbs and fat over target | "66 g o..." and "23 g o..." cut off, so I cannot see "over" | Full words | y1.png | must-fix |
| 3 | Search "egg" (also "anda", "anday") | "egg": raw egg first. "anda"/"anday": anda curry first, raw egg high up | Boiled or fried egg first | none | must-fix |
| 4 | Search "spinach"; "chawal"; "chanay" | Uncooked frozen spinach first; microwave rice cup above Plain rice; jarred chickpeas above Cholay | Cooked home food first | none | should-fix |
| 5 | Search "safaid chawal", "sufaid chawal", "chutney", "chatni", "tala anda", "roh afza" | Nothing found (rooh afza, sharbat, fry anda, boiled rice do work) | Plain rice, a chutney, fried egg, Rooh Afza | none | should-fix |
| 6 | Step with a timer running: tap "Start again" under the time chips | Timer went 9:00 back to 10:00 at once. Top link also says "Start again" but goes to the first page | Different names ("Restart timer", "Back to first step") and ask first | u3.png | should-fix |
| 7 | Start a timer, then reload the page (as when the phone closes the app) | Timer is gone, no message | Timer still counting, or told it was lost | none | should-fix |
| 8 | Search my food > Edit or delete > "Delete this food" | No question, no message in the sheet. Undo is hidden behind the sheet, seen only after "Done" | "Deleted. Undo" where I am | h-del.png, h-done.png | should-fix |
| 9 | New food, per 100 g, no serving weight, "Save and add" | 100 g (466 kcal) logged at once; I was never asked how much I ate | Ask the amount first (I ate a handful) | f-saved.png | should-fix |
| 10 | New food > "1 serving", leave weight empty, Save | "Type what one serving weighs. It is on the packet" but my packet has none | "Not on packet?" choice, or help guessing | none | should-fix |
| 11 | Start two timers, go to Day | Names cut to "Step 1 · Desi egg muffins ..."; panel covers Add food | "Knead dough" or the step's first words | u7.png | nice |
| 12 | New food: add up over 100 g, then correct the number | Old red message stays until I press Save again | Message goes when I type | none | nice |
| 13 | Log 10 days, open Day | Backup card is good but sits below all meals | Seen without scrolling | x10b.png | nice |
| 14 | New food form, "One serving is" box | Hint cut: "1 bar, 1 pot, 1 slic" | Short hint | 13-form.png | nice |

What worked: kJ typed as kcal is explained with the right number; comma accepted; empty carbs, empty kcal and words get clear messages;
food found again and edited; Undo after Done works; "Time's up" with OK is very clear; file save, "Last backup", restore in a fresh browser with Merge/Replace all worked.
Not tested: timer sound and vibration (cannot hear them here).
