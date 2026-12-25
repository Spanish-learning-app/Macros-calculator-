# Sprint 5, step 1: which meal preps do people really cook? (2026-12-25)

**The Boss, today:** "Maybe add some more meal prep options by researching more, idk maybe from yt or TikTok channels where people try these recipes etc or websites".
**Goal of this step:** a ranked list of preps that many people cooked, liked and repeated. No recipes yet, no app changes.

**The person it is for:** PhD student in Barcelona, beginner cook, small kitchen (hob, oven, microwave, fridge with freezer, blender), cooks on Sunday, takes a box to lunch, eats halal, shops at
Mercadona, a halal butcher and a Pakistani grocery, wants about 35 to 50 g protein and 550 to 750 kcal in a lunch or dinner.

**The Boss's food rules:** variety, easy, beginner methods. Lunches are never roti with salan; Pakistani lunches only with rice, and at most about 1 in 4. No pork, no alcohol in the cooking (say which swap:
wine, mirin, bacon, pancetta, gelatine). We have 64 preps already: list them with
`node -e "import('/home/user/Macros-calculator-/app/data/index.js').then(({FOODS})=>FOODS.filter(f=>f.group==='lunchbox').forEach(f=>console.log(f.slots.join('+'),'|',f.name)))"`.
A near-repeat of one of them does not count.

**Where to look**
- **YouTube and TikTok themselves are closed to us:** YouTube answers automated readers with a captcha, and TikTok's rules forbid them. Do not open their pages, do not work around it, no mirror or download sites.
  Use the web search instead (it shows titles, channels, often views and descriptions), the creators' **own recipe websites**, and articles where someone cooked the famous recipe and says how it was.
- **Recipe sites with many reader reviews.** Read the reviews, not only the stars: how it was on day 3 or 4, after the freezer, after the microwave; what people changed; what went wrong.
- If a site refuses, leave it and take another. Use a generic client name, no personal details. Only write what you read in this task: no numbers from memory, no made-up link.

**A candidate needs** at least two independent sources that you opened, one of them with evidence that people cooked it (number of ratings, reviews quoted in a few words, or views shown by the search).

**Deliverable:** `team/feedback/s5-scout-<you>.md`, best first, 18 to 22 candidates. For each, 3 to 5 lines: name · slot · style (Mexican, Asian, Italian, Spanish, Middle Eastern, American, desi, ...) · what is in it ·
evidence (source, link, ratings or views, what reviewers said about keeping and reheating, in your own words) · minutes and difficulty · halal swap if any · what is hard to find in Barcelona and the stand-in · fridge days and freezer.
End with "Looked good, but no" (up to 8, one line each with the reason: soggy, dries out, too fiddly, only famous for looks) and what reviewers complain about most in meal prep.
Do not commit, do not start agents, do not change other files.

| Scout | Part |
|---|---|
| Mariam | Lunch boxes (hot and cold), breakfasts and snacks: famous video recipes (dense bean salad, egg roll in a bowl, crunch wraps, baked oats, cottage cheese ideas, burrito freezer batches, chopped sandwiches, noodle boxes; also what is new) |
| Bilal | Dinners and freezer batches, gym cooks and halal cooks (butter chicken, halal-cart chicken and rice, peri-peri, stuffed peppers, one-pot orzo, chilli, soups, tray bakes, meatballs), and Spanish "batch cooking" sites and cooks |
