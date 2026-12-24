# Katori: project status

**Read this first.** It is the short, human version of `team/state.json`, kept current after every
event, so the Boss, the team and any new Claude Code session can see what was done, what is next and
how to pick up. Mistakes and the rules they taught us are in `team/MISTAKES.md`.

_Last updated: 2026-12-24 02:46 UTC by Omar._

## Links

- **The app:** https://claude.ai/artifact/GusJdyjFkPK4yftNRPzFrY (**v5**, published 2026-10-18). It is public.
- **Offline copy:** `dist/katori.html` (`npm run build:single`), one file that works without internet.
- **Team HQ dashboard:** https://claude.ai/artifact/PMwzk6CNUn4p8BX6d1Smaq (the Boss's inbox is there)
- **Branch:** `ccr-247c106e-lzhd86`.

> **GitHub refuses pushes since 2026-12-23** (403: the Claude GitHub App has no access to this
> repository). Reading works. The Boss has to reconnect it. Until then commits are only in this session's
> container: retry the push at every step.

## Where we are: Sprint 4, the cross-test wave

The Boss, 2026-12-23: "cross test this app like all together and check for every missing thing … if there
is anything you think should be updated, should be managed well, do it." Plan: `team/briefs/s4-coverage.md`.

| Item | State |
|---|---|
| Audit of v5: 612 browser tests, 760 unit tests × 3 time zones, accessibility scan (0 violations), New Year week, Ramadan 2027 | done, all pass |
| Own foods from a label; kitchen timers; backup file and reminder; 320 px fix; `templates.js` removed | done in code with tests (Omar), not yet published |
| Everyday foods: 224 written (Javier 74, Yusuf 101, Zainab 49) | done |
| Review A: Javier's and Zainab's 123 foods, 45 corrected, 11 cooked versions added | done (Ayesha, `research/review/sprint4-a.md`) |
| Review B: Yusuf's 101 foods and two chutneys (gate G19 back to 0) | done (second reviewer, `sprint4-b.md`: 32 corrected) |
| Nasreen 7/10: 14 findings, 12 fixed; the backup card stays below the meals, "anda" keeps anda curry first | done (`team/feedback/sprint4-nasreen.md`) |
| Mariam 7/10: Week average counted planned food, scaled recipe amounts, freeze advice, reheat line, Spanish words | fixed with tests (`team/feedback/sprint4-mariam.md`) |
| Bilal 6/10: two tabs lost entries, a recipe edit changed past days, screens failed offline, Back, focus, limits | fixed with tests (`team/feedback/sprint4-bilal.md`) |
| Search: ignores amounts, shows the closest food, about 200 extra Spanish and everyday words (`app/data/search-words.js`) | done in code |
| "How we worked this out" under the targets (setup and Profile) | done in code |
| Second food wave (`team/briefs/s4-wave2.md`): Javier 56, Zainab 29 | written |
| Review C of those 85, plus two halal rulings and portions (`team/briefs/s4-review-c.md`) | running (Ayesha, on this branch) |
| Third and last food wave (`team/briefs/s4-wave3.md`), then its review | running (Yusuf, in the scratchpad copy `wave3`: copy `spec-yusuf2.mjs`, his sheets, the coverage list and the new cache files over when he is done) |
| Browser tests on the build of 02:30 UTC: 672 pass on four screen types | done |
| Upgrade test: a v5 diary opens in the new build with the same rows and totals; no food or serving id is gone | done |
| Accessibility sweep at 320, 400 and 1280 px, light and dark: timers covered the food list, step text not reachable by keyboard | both fixed (MISTAKES M-22), sweep clean |
| About shows the version and what is new; README | done |
| Last full `npm run check`, browser tests and orphan check on the final foods | next |
| Offline copy, publish v6, report, dashboard | last |

## Done before

- **Sprint 1** (logging, targets, Pakistani and Spanish food data): Report #1.
- **Sprint 2** (halal meal prep, no-cook tier, shopping list, design refresh): Report #2.
- **Sprint 3** (protein tips, Ramadan mode, weight trend, cooking methods, 64 preps, plans): Report #3, delivered as v5 on 2026-10-18.

## Orphan check (MISTAKES M-01): everything below is in the app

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
