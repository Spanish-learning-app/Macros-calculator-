# Re-check of version 6 (Kenji with the customer panel's lists, 2026-12-25)

Three testers wrote 43 findings on the build before the fixes: `team/feedback/sprint4-bilal.md` (15), `sprint4-mariam.md` (14),
`sprint4-nasreen.md` (14). Nobody has checked them on the published version. Do that.

- App: http://127.0.0.1:4190 (frozen copy of version 6). Use only this copy. Do not start, stop or test another server.
- Tool: Playwright scripts in `/tmp/claude-0/s/503069198084/scratchpad/recheck/` (`import { chromium } from 'playwright'`; no install, no traces).
  Phone 360x740, locale en-GB, time zone Europe/Madrid; `page.clock.setFixedTime` or `clock.install` for dates. A fresh context starts at setup: "Skip".
- Repeat what each finding's "What I did" says and look at what the app does now. Take a screenshot when the finding is about how it looks, and open it.
- Put several findings in one script. Read app code only to find a selector, never as proof that something works.
- Do not change the app or commit. Only write `team/feedback/sprint4-recheck.md`.

Skip, already decided in `team/DECISIONS.md`: Bilal 10 (03:30 in Ramadan), 11 (chains), 15 (family pot).

Output: one table with `finding (B1, M4, N7 …) | fixed / partly / not fixed | what you saw`, then at most 5 new faults you met on the way, with steps to
repeat each. No score, no praise. At most 90 lines. Your final message: the counts, every "partly" and "not fixed" in one line each, and the new faults.
