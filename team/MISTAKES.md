# Mistakes and lessons

Every team member and every new Claude Code session reads this file **before starting work**
(PLAYBOOK §4 step 1, `team/briefs/_common.md`). It exists because the Boss asked for it on
2026-10-16 after finding that the recipe methods were written but never reached the app.

**How to add an entry:** whoever makes or finds a mistake adds it here the same day: newest first,
one block each. Say it plainly, with no excuses. The **Rule** line is what everyone must do from now on.
The Manager (Omar) checks this file at every review meeting and before every report to the Boss.

## Standing rules (short list, from the entries below)

1. **Done means the Boss can see it in the app.** Research, sheets and docs are inputs. A task that
   produces something for the user is not done until it is in `app/data` or the UI, or a written
   decision says it stays out. (M-01)
2. **Every brief names the app field or screen the output lands in.** If the contract has no field
   for it, add one or decide in writing to leave it out. (M-01)
3. **Before each report to the Boss, run the orphan check:** compare what the Lab wrote with what
   the app shows (see `team/STATUS.md` → "Not in the app yet"). (M-01)
4. **Restart people with fresh agents. Never replay transcripts.** At most 3 at once. (M-02)
5. **Timestamps come from `date -u`.** Never guess the time. (M-03)
6. **A count is a number you checked.** Pack sizes, egg weights and portion grams are worked from a
   cited unit weight, and a test checks them. (M-04, M-08)
7. **Tests must not depend on machine load or the clock's time zone.** (M-06, M-12)
8. **Never `git stash`, reset or checkout while others are working.** The working tree is shared. (M-07)
9. **Match a recipe ingredient to the record for the same cut and fat level**, and sanity-check
   the per-box numbers against the source. (M-09)
10. **Check what the Boss eats, not what is easy for us to make.** Variety rules are in
    `team/briefs/s3-variety.md`. (M-11)
11. **Answer a Boss message first, before restarting the team.** (M-13)
12. **Never claim a feature in a report before tapping it in the running app.** (M-14)
13. **Measure what people look for, not only what we made.** The coverage list
    (`research/everyday/coverage.mjs`) must pass; add a line whenever a search disappoints. (M-18)
14. **Run `npm run check` after every commit, tooling included,** and run a command from a clean
    checkout before telling the Boss it works. (M-19)
15. **Test the app the way it lives on a phone:** two tabs, a page left open for a day, no internet,
    the Back button, and changing something that old days point at. (M-21)
    Test a search from inside a meal, not on its own: the meal changes the order. (M-25)
16. **A test run names the commit it tested and proves it:** `npm run test:release` before every publish. (M-23)
17. **Read the clock (`date -u`) before writing any time** in a record or on the dashboard; never estimate it. (M-26)
18. **Nothing about the Boss or the project goes out in a web request,** the app's name included: use a neutral client name. (M-27)
19. **Never write "tested" for food nobody cooked.** Our recipes are worked out from published ones; say that. (M-28)
20. **Before a script reads a website, read the site's robots.txt; and commit every input a build needs.** A folder that is not in the repo does not
    exist tomorrow. (M-29)
21. **In every method raw meat is cut last, or the board, knife and hands are washed before anything eaten raw;** and the text says what to do with a
    normal kitchen (one 28 cm pan, one 3-litre pot). A beginner reads every new method before it goes in the app. (M-30)

## Log

### M-30 · 2026-12-25 (found by Nasreen, reading) · Yusuf, Zainab, Javier, Omar · Raw chicken cut before the salad

- **What happened:** in 4 of 25 new methods the raw chicken or beef was cut first, and salad, garlic or parsley that is eaten raw came next on the same board,
  with no word about washing. Two more pots were too big for the 3-litre pot most students own.
- **Root cause:** the numbers check and the writer both read a recipe for amounts and times. Nobody read it with one board and one pot in mind. Omar had read the
  methods too and called them good.
- **Fix:** raw meat is cut last and the board, knife and hands are washed after it; a tip for small pots. Standing rule 21. Methods 1–64 are checked for the same fault.

### M-29 · 2026-12-25 (found by Mariam and Omar) · Omar, Yusuf, Javier · Shop prices from a closed address, kept in a folder that vanished

- **What happened:** in October our scripts read Mercadona's prices and labels from the shop's data address. Its robots.txt keeps automated readers
  out of that address; nobody had looked. And the answers were only in an uncommitted cache, so on a new machine the meal-prep build could not run at all.
- **Root cause:** we tested that the address answered, not whether we may use it; and the build was only ever run where the cache existed.
- **Fix:** the scripts that read the shop are deleted. The October prices are in `research/yusuf/prices-mercadona.json`, rebuilt from our own sheets;
  the rebuild gives the same app data byte for byte. New ingredients simply have no price. Standing rule 20.
- **Again the same night (Ayesha, review F, reported by herself):** one request to Mercadona's closed address, two pages that robots.txt disallows
  (indianbureaucracy.com and a Tea for Turmeric search page), and about 41 page requests with a browser-style client name instead of a plain one. Nothing from
  those three addresses is used. The rule was in this file but not in her brief: every brief that needs the web now carries it.
- **What stays allowed:** Open Food Facts. Its robots.txt keeps crawlers out of `/api`, but its own API page offers it to programs, at most 15 products a minute.
  We use it for single labels only; for more than a few hundred products it asks people to download its data file.

### M-28 · 2026-12-25 (found by Omar) · Omar · "Tested halal recipes" in the app

- **What happened:** the meal-prep library said "Tested halal recipes from the Nutrition Lab" in every version up to 7. Nobody cooked them: amounts,
  numbers and methods are worked out from published recipes, food tables and labels.
- **Root cause:** a friendly heading nobody checked against the facts.
- **Fix:** the line now says "worked out from published ones". New preps quote what people who cooked the published recipe say, with the link.

### M-27 · 2026-12-25 (found by Javier) · Omar · The app's name went out in web requests

- **What happened:** four lookup scripts (`research/javier/off.sh`, `market.mjs`, `research/yusuf/off.mjs`, `mercadona.mjs`) named the app in every
  request to Open Food Facts and Mercadona since October. No personal details were in it.
- **Root cause:** a habit of polite API use, never checked against the rule that the project stays private.
- **Fix:** all four send a neutral name now; standing rule 18.

### M-26 · 2026-12-25 (found by Omar) · Omar · Times written by feel

- **What happened:** I wrote 04:25, 04:30 and 04:50 UTC into the minutes, the status file and the dashboard. It was 04:16 to 04:21.
- **Root cause:** I guessed how long the meeting had taken instead of reading the clock.
- **Fix:** all entries corrected within minutes; standing rule 17.
- **Again the same night:** 05:09 and 05:11 written when it was 05:08. Corrected; the clock is now read in the same command that writes the time.

### M-25 · 2026-12-25 (found by Kenji, re-check of version 6) · Omar · "Egg fixed" was true only outside a meal

- **What happened:** I reported that "egg" and "anda" show a cooked egg first. In breakfast they did. In lunch and dinner the raw egg or the
  anda curry still came first, and that is in the published version 6. Two more fixes were only half done ("2 roti" opened at 1; "use ¾" still
  stood beside a list already scaled).
- **Root cause:** the tests searched without a meal, and in the app each meal moves its usual foods up. Nobody repeated the testers'
  steps on the finished build before Report #4.
- **Fix:** version 7. The search tests now pass the lunch hints. All 40 findings were repeated on version 6 (`team/feedback/sprint4-recheck.md`).
- **Again the same night:** I moved the backup reminder above the meals and tested "is it in the viewport". The Day jumps to the current
  meal when it opens, so the card was above the screen, or behind the totals bar with the test still green. The full test caught it on the
  small screen before publishing. The test now checks that nothing covers the card.
- **Rule:** a finding is closed by repeating the tester's own steps on the build that goes out, not by a test near it. "Visible" means a
  picture was looked at.

### M-24 · 2026-12-24 (found by Omar, before sending) · Omar · A backup file that could not be restored

- **What happened:** the source file for the Boss was made from a partial copy of the git history (this container clones only the
  last commits). `git bundle verify` said "complete history", but cloning from the file failed. It was never sent.
- **Root cause:** the container's repository is shallow, and the check used was not a real restore.
- **Rule:** run `git fetch --unshallow origin <branch>` before `git bundle create`, and restore from the file in an empty folder before sending it.

### M-23 · 2026-12-24 (found by Omar, from his own test run) · Omar · A full test run on the wrong build
- **What happened:** I froze a new copy of the app and ran all 684 browser tests. The old test server was still running on that port, so every test looked at the copy of an hour earlier. It showed only because four tests cover things the old copy does not have; without them I would have reported "all pass".
- **Root cause:** I stopped the server by a saved process number that belonged to its parent, did not check that it was gone, and checked only that the port answered, not what it served.
- **Fix:** `npm run test:release` starts and stops its own server and compares every served file with the commit; it refuses to run if one differs.
- **Rule:** a test run states which commit it tested, and proves it. "The port answers" is not proof.

### M-22 · 2026-12-24 (found by Omar, small-screen sweep) · Lena, Omar · The kitchen timer covered the food list
- **What happened:** with a timer running, its strip floated in the middle of the Add food sheet, on top of the second result. On a 320 px phone the first food could not be opened. In step mode, a long step on that phone could not be scrolled from the keyboard. Neither was published.
- **Root cause:** the strip was placed for the main page (above the navigation) and only looked at there. The new feature was tested with nothing else open.
- **Fix:** inside a card or sheet the timers are its last row; the step text can take the focus when it scrolls, and each step starts at its top. Tests in `sprint4.spec.js`.
- **Rule:** something that floats over the app is looked at on every screen it can meet: page, sheet, card and step mode, at 320 px.

### M-21 · 2026-12-24 (found by Bilal and Mariam, Sprint 4 test) · Lena, Omar · The diary could lose or change what was logged
- **What happened:** three faults were live in v5 since October.
  - With two tabs open, the one opened first saved its old diary over the newer one: a logged banana was gone.
  - Editing the oil in your own recipe changed last week's days too, without a word.
  - The Week average mixed in planned food, so a week with four planned boxes showed 684 kcal.
  - A screen opened without internet said "coming in Sprint 1", our own note from October.
- **Root cause:** every test used one tab, one visit and a working connection. "Entries follow the live food" was right for our corrections and wrong for a person's own recipe, and nobody asked which.
- **Fix:** tabs take over each other's saves; a recipe change asks "Keep past days / Change them too"; the average counts eaten food only; the other screens load ahead and an honest message replaces the note. Tests: `sprint4.spec.js`, `sprint4.test.js`.
- **Rule:** standing rule 15.

### M-20 · 2026-12-23 (found by Ayesha, review) · Javier, Zainab · A dish record that was not the dish it is named after
- **What happened:** "paneer" came from a USDA survey row that is really boiled-down milk (22.5 g carbs; real paneer has about 4.5 g), and "palak paneer" from one made with cottage cheese (101 kcal instead of 168). 45 of the 123 records she read needed a correction.
- **Root cause:** we matched the name of the survey dish and did not open its ingredient list.
- **Fix:** both rebuilt from a label and a recipe. The second reviewer opened the ingredient list of every survey dish.
- **Rule:** before using a composite dish from a table, read what it is made of. No new food is published before a reviewer has passed it (gate G19 = 0).

### M-19 · 2026-12-23 (found by Omar, cross-test) · Omar · Red checks and a broken command after the offline copy
- **What happened:** on 20 Oct I committed `dist/katori.html` without running `npm run check`; it failed prettier from then on. I also told the Boss that `npm run build:single` works, but it needed a package I had installed by hand, so a clean checkout failed.
- **Root cause:** I treated "one small file after delivery" as outside the normal gate.
- **Fix:** the build fetches a pinned esbuild itself; `dist/` is out of prettier; publishing refuses when the offline copy is older than the app. (Commit cab1018 calls this M-18.)
- **Rule:** standing rule 14.

### M-18 · 2026-12-23 (found by Omar, cross-test) · Omar, Ayesha · 201 of 295 everyday searches found nothing
- **What happened:** we delivered with 351 checked foods, but no strawberries, chocolate, crisps, plain tea, lamb chops or sushi. The Boss's own words ("croissants, local things") were covered; ordinary food was not. `customFoods` also sat in the stored data since Sprint 1 with no screen to make one (M-01 again).
- **Root cause:** every check asked "is each food right?" and none asked "can people find what they eat?". The testers followed scripts built around foods we had.
- **Fix:** Sprint 4 adds the missing foods, own foods from a label, and a coverage test.
- **Rule:** standing rule 13.

### M-17 · 2026-10-16 (found by Bilal, Review 3) · Yusuf, Omar · `timeNote` written for 10 recipes, shown nowhere (M-01 again)
- **What happened:**
  - Yusuf added a `timeNote` (for example "plus a 4-hour marinade") to 10 recipes on 10-16.
  - No screen reads the field, so the chicken tikka card says "40 min" with no word about the marinade.
  - My orphan check that night ran before the field existed, and nobody re-ran it.
- **Root cause:** a new data field was added without a UI owner or a check that someone reads it.
- **Fix:** Lena shows it (or Yusuf folds it into the honest total time), and the R3 fix wave covers it.
- **Rule:**
  - Every new Lab field needs a named consumer (a screen) in the same task; otherwise it doesn't ship.
  - The orphan check runs again before every report, not only once.

### M-16 · 2026-10-16 (found by Ayesha's review) · Yusuf · Light mozzarella linked to the full-fat record (M-09 repeat)
- **What happened:** three new preps use light mozzarella in the recipe, but the build mapped it to the full-fat mozzarella record. Ayesha says the shown numbers are still within tolerance because Yusuf's label values were used for those lines. The link was still wrong. Separately, two "halal" preps linked the soy-sauce record that is `check`.
- **Root cause:** the build's ingredient → record map falls back to the nearest existing record when the exact product has none, and nobody saw it.
- **Fix:** Javier adds `es-mozzarella-light` and `intl-soy-sauce-halal`, and Yusuf remaps and rebuilds.
- **Rule:** the build must **fail** when an ingredient maps to a record of a different product (fat level, halal status). It never silently falls back. Ayesha reviews every new recipe composite before it ships.

### M-15 · 2026-10-16 (found by Yusuf) · Yusuf, Omar · The meal-prep guide claims "60 € or less" for a 77 € week
- **What happened:**
  - The budget week was redone for variety, and its till total rose from 54.98 € to 77.17 €.
  - The guide's sentence "60 € or less at the till" was hand-written and was not updated.
- **Root cause:** a number in prose was typed by hand instead of being generated from the data.
- **Fix (2026-10-16 night):** a new budget week at **58.97 €** (cheaper than the low-cook week's 75.64 €), 127–141 g protein a day. Every figure in the budget and low-cook sections is now generated by `build.mjs`. The plan card says "Under 60 €" only while the data supports it.
- **Wider sweep (Yusuf):** the same grep found more hand-typed figures that were wrong, all now generated:
  - the lunch paragraph said "five hot, three hot-or-cold, four cold"; the true split is 7 / 7 / 8, across 22 batches;
  - merienda protein said "12–25 g"; it is really 8–14 g;
  - the low-cook week said "2,000–2,200 kcal"; it is really 1,841–1,981;
  - the count of desi dinners and the list of unpriced recipes were also typed by hand.
- **Rule:** any number shown to the Boss (in the app, the docs or a report) is generated from the data or checked against it at the time of writing.

### M-14 · 2026-10-15 (found 2026-10-16 by the orphan audit) · Omar · Report #2 claimed a feature the app doesn't have
- **What happened:**
  - Report #2 told the Boss "the feta salad box has a one-tap halal swap (Burgos 0%)".
  - In fact the Burgos version is a separate prep you have to find yourself, and there is no swap button.
- **Root cause:** I wrote the report from Yusuf's data report ("a real alternative record") and never tapped through it in the app.
- **Fix:** I told the Boss. A real swap button is now planned (STATUS O6).
- **Rule:** every feature claimed in a report to the Boss is checked in the running app first: open it and tap it.

### M-13 · 2026-10-15 · Omar · A Boss message waited behind a usage pause
- **What happened:** a Boss message arrived just before a session limit. The reply came hours later, after the restart work.
- **Root cause:** the resume protocol starts agents before it reads the conversation.
- **Fix:** Boss messages and the dashboard inbox now come first.
- **Rule:** answer the Boss first, then restart the team.

### M-12 · 2026-10-15 · Hamza (test), Omar · Flaky search speed test
- **What happened:** the "search < 16 ms" test failed when other sessions loaded the machine. It looked like a regression but was not.
- **Root cause:** the test measured wall-clock time.
- **Fix:** it now measures process CPU time, takes the median of 7 trials, and has 3 warm-ups.
- **Rule:** speed tests measure CPU time and use medians.
- **Again 2026-12-25:** one Week test read the rows once, right after changing the page, and failed when the computer was busy (1 of 692). It now waits for the row;
  40 runs in a row passed with 8 at once. The other tests that read right after a page change were checked: they wait.

### M-11 · 2026-10-15 · Yusuf, Omar · Meal prep was mostly desi and thin
- **What happened:** of 40 preps, dinners were 7/10 curries with roti, and lunches had near-repeats (lentil or chickpea with tuna). There were no sandwiches, pastas, wraps or bowls. The Boss had to point it out.
- **Root cause:** we built from the team's own cooking, and nobody checked the spread per slot against how the Boss eats.
- **Fix:** brief s3-variety: at least 4 styles per slot, at most about 1 in 4 desi lunches, never roti with salan at lunch. Yusuf is adding 20–25 international, easy preps.
- **Rule:** count variety per slot before calling a library done.

### M-10 · 2026-10-15 · Lena, Javier · Shopping list in grams, not packs
- **What happened:** the first shopping list said "1,350 g chickpeas" where a shopper needs "3 × 400 g jars". Mariam found it in Review 2.
- **Root cause:** the list was built from the data model, not from a trip to Mercadona.
- **Fix:** `pack` sizes on records, and the list shows packs, then counts, then grams.
- **Rule:** design outputs for the moment the user uses them (in the shop, at the stove).

### M-09 · 2026-10-14 · Yusuf (found by Ayesha's review) · Beef mince linked to the wrong record
- **What happened:** the keema preps were costed and counted on a generic beef-mince record, not the lean mince the recipe uses, so fat per box was too high.
- **Root cause:** we matched the record by name, not by cut and fat level.
- **Fix:** relinked to `intl-beef-mince-lean-raw` and rebuilt, with Ayesha's other remaps.
- **Rule:** match on cut and fat level, and compare per-box macros with the source.

### M-08 · 2026-10-15 · Javier · Quinoa pouch undercounted
- **What happened:** one quinoa record mixed home-boiled values (120 kcal/100 g) with a pouch serving. Pouch eaters were logged 36 % under (150 kcal against a real 234).
- **Root cause:** two different foods shared one record.
- **Fix:** split into home-boiled quinoa and `intl-quinoa-pouch` from the label.
- **Rule:** one record per real product, and the source note states the label basis.

### M-07 · 2026-10-14 · Lena · `git stash` during parallel work
- **What happened:** a `git stash` / `stash pop` in the shared working tree hid Ayesha's unsaved files for about 10 seconds. It popped cleanly, but it could have lost her work.
- **Root cause:** git was used like a solo repo.
- **Fix:** none needed this time. The rule is now in the briefs.
- **Rule:** no stash, reset or checkout. Only the Manager commits.

### M-06 · 2026-10-14 · Kenji · Test expected values worked out wrongly
- **What happened:** QA tests failed against correct app code twice because the hand-worked value was wrong (`lbFromKg(82)`, and an Arabic-letter fold).
- **Root cause:** the expected value was not re-derived from the rule text.
- **Fix:** the test was corrected.
- **Rule:** when a test fails, check the test's arithmetic before filing a bug.

### M-05 · 2026-10-15 · Hamza (code), Kenji (found) · "rotis" did not find roti
- **What happened:** `singularWord` kept every word ending in "-is", so "2 rotis" found only preps (BUG-S1).
- **Root cause:** the guard was meant for "-ss/-us/-is" Latin words and did not think of desi "-i" foods.
- **Fix:** the guard is now only `-ss/-us`.
- **Rule:** test search with how the Boss types: plurals, Urdu and Spanish names.

### M-04 · 2026-10-15 · Javier · 12 eggs = 720 g
- **What happened:** the egg pack was 720 g for 12 eggs, but a large egg is about 50 g edible, so 600 g. The list came up two eggs short (BUG-SH1).
- **Root cause:** we used the shell weight, not the edible weight.
- **Fix:** `pack.grams` 600, and a test sweeps every pack that has a count.
- **Rule:** see standing rule 6.

### M-03 · 2026-10-14/15 · Omar · Future-dated dashboard timestamps
- **What happened:** feed entries on the dashboard showed times hours ahead.
- **Root cause:** I wrote times from memory instead of the clock.
- **Fix:** I corrected them, and run `date -u` before every write.
- **Repeat (2026-10-16 01:57 UTC):** I did it again an hour after writing this rule: I wrote "02:12" into the feed, state.json and STATUS when the clock said 01:57. I caught it myself and corrected it.
- **Second repeat (2026-10-16 07:06 UTC):** a dashboard feed entry said 07:08, which was 2 minutes in the future. Dashboard writes go through a tool call, not a shell command, so the rule above did not cover them.
- **Third repeat (2026-10-18, Kenji, caught by himself):** three journal timestamps were written ahead of the clock and corrected before the report. The rule applies to every member's journal, not only the dashboard.
- **Fourth repeat (2026-12-23, Omar):** I typed two dashboard times by hand (22:24 and 21:30) after two months away. Corrected from the clock and the chat.
- **Extra rule:** run `date -u` in the same command that writes the timestamp, never earlier. For dashboard writes, run `date -u` in a call **right before** the write and copy that exact time. Never round up.
- **Rule:** see standing rule 5.

### M-02 · 2026-10-14 · Omar · Usage window burned in ten minutes
- **What happened:** six agents were resumed by replaying their long transcripts, and a whole usage window was gone in about 10 minutes.
- **Root cause:** a resume replays the full context.
- **Fix:** fresh agents restart from their journals, at most 3 at once (PLAYBOOK §4.7).
- **Rule:** see standing rule 4.

### M-01 · 2026-10-14 → found 2026-10-15 by the Boss · Omar (owner), Lena, Yusuf · Recipe methods never reached the app
- **What happened:**
  - Yusuf wrote a `## Method` plus reheating, shopping, cost-per-box and references sections for all 40 preps in `research/yusuf/recipes/*.md`.
  - The app showed ingredients, amounts and the shopping list, but no way to cook them.
  - The Boss found it.
- **Root cause:** it was a mistake, not a plan to do it later.
  - Lena's recipe contract (ARCHITECTURE §13.1) had no `method` field.
  - Yusuf's `build.mjs` copied only the numeric fields into `app/data`.
  - Omar's checks (tests, data gates, tester scores) proved the numbers were right. Nothing checked that what the Lab wrote for the user reached the user.
  - The testers also did not ask how to cook, because they tested logging, not cooking.
  - Three people each assumed another stage covered it.
- **Fix:**
  - Brief s3-method: a beginner `method` on every library recipe, generated from the sheets by `build.mjs`.
  - A "How to make it" section and a step mode in the app.
  - A full orphan audit (`team/STATUS.md`).
- **Rule:** standing rules 1–3. Briefs say where each output lands in the app. Done = visible in the app. There is an orphan check before every report.
