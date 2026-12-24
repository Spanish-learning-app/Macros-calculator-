# Report to the Boss #4: the cross-test and version 6

**From:** Omar Farooq (Manager) · **Date:** 2026-12-24

## Short version

You asked for a test of the whole app, everything missing, and fixes. The biggest gap was food: 201 of 295 everyday
searches found nothing. Katori now has 726 foods instead of 351. Three testers used the new build and found faults that were live since
October; those are fixed. Version 6 is live at the same link: https://claude.ai/artifact/GusJdyjFkPK4yftNRPzFrY

## Faults we found and fixed

| Fault | Now |
|---|---|
| Two open tabs: the older one could overwrite what you logged in the other | Both are kept |
| Editing your own recipe changed past days without asking | It asks: keep past days, or change them too |
| The Week average counted planned food as eaten | It counts only what you ate |
| Some screens did not open without internet | They load ahead, with an honest message if they cannot |
| Search offered a wrong food with confidence ("vegetables" gave cooking oil) | 755 everyday words checked; a look-alike says so |

## New

- **Foods:** fruit, vegetables, drinks, snacks, sweets, takeaway, and Pakistani dishes, in English, Spanish and Roman Urdu. A second
  person checked all but 12 of the 375 new foods (those 12 the reviewer added herself), and corrected 129 before they went in.
- **Your own food from a label:** if a food is missing, enter its label once and it is saved.
- **Search** shows the closest food when there is no exact match. Salt and spices need no logging, and it says so.
- **Kitchen timer** inside the step-by-step cooking.
- **Your targets** explain how they were worked out.
- **Backup** as a file, with a reminder. **About** shows the version and what is new.

## Honest gaps against the big apps

- No barcode scanner, and no syncing between devices: use a backup to move your diary.
- No chain-restaurant items (Big Mac): we cannot confirm the meat is halal.
- Restaurant and home dishes are estimates from standard recipes, and say so.
- 86 of the 755 words still have no direct match: pork, alcohol, chains and rarer dishes (thai curry, sohan halwa). Many show the closest food.

## Tests

On the exact commit that is live (`d697c2d`), 0 failures:
- 171 browser tests on each of four screen types (684 in all) and 789 unit and data tests in three time zones.
- Accessibility and layout sweep at 320, 400 and 1280 px, light and dark: nothing found.
- A diary made in version 5 opens in version 6 with the same entries and totals.
- All 76 live files match the tested commit. We could not open the public link itself from here (it has a bot check).

We also made mistakes tonight, now in `team/MISTAKES.md` (M-21 to M-24): among them, one full test run was on an old copy of the app.

## From you

1. **Reconnect GitHub.** It refuses our uploads, so version 6's source is only in this session and in the backup file we sent you.
2. Tell us any food you search for and cannot find.
