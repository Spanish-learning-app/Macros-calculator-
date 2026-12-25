# Katori: project status

**Read this first.** It is the short, human version of `team/state.json`, kept current after every
event, so the Boss, the team and any new Claude Code session can see what was done, what is next and
how to pick up. Mistakes and the rules they taught us are in `team/MISTAKES.md`.

_Last updated: 2026-12-25 04:50 UTC by Omar._

## Links

- **The app:** https://claude.ai/artifact/GusJdyjFkPK4yftNRPzFrY (**v7**, published 2026-12-25 04:04 UTC from commit `c210283`). It is public.
- **Offline copy:** `dist/katori.html` (`npm run build:single`), one file that works without internet.
- **Team HQ dashboard:** https://claude.ai/artifact/PMwzk6CNUn4p8BX6d1Smaq (the Boss's inbox is there)
- **Branch:** `ccr-247c106e-lzhd86`.

GitHub: pushing works again since 2026-12-24 21:44 UTC (the Boss reconnected it). It was refused from 2026-12-23 with a 403.

## Where we are: version 7 is live, version 8 is being built

The Boss, 2026-12-25: "Update anything pending." Done: every open item that could be closed is in version 7.

| Item | Where |
|---|---|
| 9 new foods (726 → 735): jelly, sugar-free jelly, Thai curry, pasta Alfredo, börek, kibbeh, fattoush, rabri, sohan halwa; Ayesha corrected 7 of them | `research/everyday/spec-omar*.mjs`, `research/review/sprint4-e.md` |
| Kenji repeated 40 tester findings on version 6: 31 fixed, 7 partly, 2 not. Fixed since: all but B3 (below) | `team/feedback/sprint4-recheck.md` |
| "egg" and "anda" show a cooked egg first in every meal; "2 roti" fills in 2; a box past its use-by says so before you add it | MISTAKES M-25, `docs/ARCHITECTURE.md` §5.6 |
| The backup reminder is seen on opening the Day; the Undo bar no longer hides the last row on wide screens |  |
| Tests on the live commit: 692 browser, 791 unit × 3 time zones, sweeps at 320/400/1280 clean, live files compared with the commit | `npm run test:release` |

**Open**

0. **Paused by the 5-hour limit (resets 07:50 UTC; a check-in is set for 07:53). Version 8 is in the branch, not published.** To continue:
   - **Last food batch (Meeting 007): written, not reviewed.** 24 records (`spec-last-pk.mjs`, `spec-last-es.mjs`) wait for **review F** (Ayesha, brief
     `team/briefs/s4-review-f.md`; she had only begun). Add Yusuf's changes to it: tostada con aceite (oil 20 → 10 g) and new portions for chapli kebab, dhaba
     paratha and biryani (`team/feedback/s4-ten-dishes.md`; NUTRITION §5.5 still says no plate weight is published).
   - **Sprint 5, more meal preps** (the Boss, 04:25 UTC: "add some more meal prep options by researching more"). Mariam's list is done
     (`team/feedback/s5-scout-mariam.md`, 22 candidates). Bilal's (dinners, freezer, Spanish batch cooking) goes to `s5-scout-bilal.md`.
     Then: Omar picks about 20, Yusuf and Zainab write them (`research/yusuf/recipes/`, with a `tried` line and a beginner method), Ayesha reviews, tests, version 8.
   - Done for version 8: search order and "X with Y", the `tried` line and "Popular" filter, "Tested recipes" wording removed (M-28).
1. **Estimates that stay estimates** until a better source turns up: weights of kunafa, zinger roll and Kabuli pulao; the kibbeh piece (55 g),
   the Alfredo plate (300 g), börek baking loss. The app marks them.
2. **Reloading the hosted page without internet does not work.** The page host decides that; the offline copy is the answer (B3).
3. Nobody has scored version 7. The best test now is the Boss using it.

**Left out on purpose:** barcode scanner, sync between devices, chain-restaurant items, plain vinegar, a "weight after cooking" box
for the family pot, a different day start at 03:30 in Ramadan (reasons in `team/DECISIONS.md`).

## Done before

- **Sprint 1** (logging, targets, Pakistani and Spanish food data): Report #1.
- **Sprint 2** (halal meal prep, no-cook tier, shopping list, design refresh): Report #2.
- **Sprint 3** (protein tips, Ramadan mode, weight trend, cooking methods, 64 preps, plans): Report #3, delivered as v5 on 2026-10-18.
- **Sprint 4** (cross-test, 375 foods, own foods, search, fixes): Report #4, version 6 on 2026-12-24. Reviews `research/review/sprint4-{a,b,c,d}.md`.

## Orphan check (MISTAKES M-01): everything below is in the app

**Sprint 4, checked 2026-12-24 10:50 UTC on the published version:** all 375 researched foods and all 64 cooking methods are in the app;
the Big Mac and Whopper are out by decision. Of 40 searches the testers tried, 38 found the right food; the other two ("gelatina", "egs") work since version 7.

Full audit on 2026-10-16 at about 01:55 UTC. Each item gets an owner and a plan, or a written decision to leave it
out (DECISIONS 2026-10-16). When an item reaches the app, move it to "Done" with the commit.

| # | Item (where it lives now) | Plan | Owner | State |
|---|---|---|---|---|
| O1 | Cooking methods, 64 preps (`research/yusuf/recipes/*.mjs` `method`) | "How to make it" section and step mode | Yusuf, Zainab (data), Lena (UI) | **done, published v4** (2026-10-16) |
| O2 | Reheating notes, food-safety rules (cool within 1 h, reheat once until steaming, ice pack), per-recipe storage plan (sheets, `RULES.mealPrep`) | Goes into each method's `boxUp`/`reheat`, plus one "Keeping boxes safe" note in Prep | Yusuf, Zainab, Lena | **done, published v4** (2026-10-16) |
| O3 | `serve` cold/hot/either on 21 preps (data only) | "Good cold" / "Microwave" chip on library cards and prep rows | Priya | **done in code** (Priya, 2026-10-16; published in v4) |
| O4 | One-line pitch and cost per box, 64 sheets (`pitch`, `## Cost per box`) | Pitch plus "≈ 1.90 € a box (prices 15 Oct)" on library cards | Yusuf (data), Priya (UI) | **done, published v4** (2026-10-16) |
| O5 | "Where to buy" notes on 27 ingredients (e.g. garam masala at the Pakistani grocery) | Shown in the weekly shopping list | Lena | **done, published v4** (2026-10-16) |
| O6 | Feta → Burgos halal swap: a separate record with no swap button. **Report #2 wrongly said "one-tap swap"** (MISTAKES M-14) | A "Halal swap" button on the feta box that opens the Burgos version | Lena | **done, published v4** (2026-10-16) |
| O7 | Low-cook week, budget week and ready-to-eat picks (`docs/MEALPREP.md`) | One-tap plans and picks per slot in Prep | Yusuf (data), Lena (UI) | **done, published v4** (2026-10-16) |
| O8 | Halal shopping guide for Barcelona (manteca, gelatina, E-471/472, "¿lleva manteca de cerdo?", butchers) | A section on the About page | Ayesha (text), Priya (UI) | **done in code** (published in v5) |
| O9 | Recipe references, 2–5 links per prep | Listed in the prep's Source panel | Yusuf (data), Lena (UI) | **done, published v4** (2026-10-16) |
| O10 | Saved-meal row shows no kcal or protein (Bilal, Nasreen) | Show kcal · protein on the row | Priya | **done in code** (Priya, 2026-10-16; published in v4) |
| O11 | Nasreen's wording carry-overs; kam-tel "half the oil" line | Copy fixes | Priya with Ayesha | **done in code** (Priya, 2026-10-16; published in v4) |
| O12 | Ramadan: full day-by-day table, ±30 min time edit (`RULES.ramadan`) | Part of the Ramadan UI | Lena | **done in code** (published in v5) |
| O13 | Urdu serving labels (`labelUr`, 454 foods) | Shown when "Pakistani meal names" is chosen | Lena | **done in code** (published in v5) |
| O14 | E2E tests for Sprint 3 features (weight, spare box, meal names, cuisine chips, tips, Ramadan, methods) | E2E suite | Kenji | **done** (2026-10-16: 524 e2e incl. all Sprint 3 features) |
| O15 | Two possible bugs from Mariam (Fill Mon–Thu after Monday; "30 g – 30 g" on picos) | Verify, then fix | Kenji, Lena | **done, published v5** |
| O16 | Accessibility and speed pass (Meeting 005) | As planned | Priya | **done in code** (2026-10-16: lazy-load, a11y re-check; published in v5) |

**Left out on purpose (DECISIONS 2026-10-16):**
- Per-ingredient Mercadona product and price lines: prices change weekly, so the app shows cost per box with its price date instead.
- `sharePct` and the vocabulary descriptions: internal.
- The sample-day templates (`app/data/templates.js`, never wired up): the weekly plans replaced them; the file was removed on 2026-12-23.
- Diet tag filters (vegetarian/vegan): decided against on 2026-12-23 (DECISIONS).

## How to resume (for a new session or after a pause)

1. `git pull` the branch (or continue from the container if pushes are still refused). Read this file, `team/MISTAKES.md` and `team/state.json`.
2. New container: run `npm run setup` once. The food tables are not in git: `research/cache/usda/` needs the three USDA zips again (SR Legacy 2018-04, Foundation 2025-12-18, FNDDS/survey 2024-10-31 from fdc.nal.usda.gov/fdc-datasets/).
3. Read the dashboard inbox (`mcp__claude-artifacts__db_list`, collection `inbox`). The Boss comes first.
4. Restart unfinished people with a **fresh** agent that reads its brief and journal. Never replay a transcript. Max 3 at once.
5. The team works 18:00–10:00 Madrid. The hourly check-in fires at :09. At the 09:09 check-in, start no new agents: commit, push, and set the dashboard to off duty.
6. Commit and push after every task, and update this file at the same time.

## Publishing notes

- `npm run build:single`, then `npm run publish:files` prints the file map (keys relative to `app/`). The page wrapper is `tools/artifact-page.html`, served as `index.html`.
- Tools: `mcp__claude-artifacts__publish_files` (the old `Artifact` tool is gone). Slug `80dac1c6-d72e-44bb-9518-dc155af18939`; pass `shared_live: "public"`, `artifact_title: "Katori"` and the live `base_version`. Remove files the app no longer has.
- If someone else published since, compare `list_files` with the repo first.
