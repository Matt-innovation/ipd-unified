# CLAUDE.md — ipd-app

The IPD app (Innovation Plumbing + Design, Brisbane): a single `index.html` web app used mainly on iPhone and iPad. Owner: Matt.

## Matt's standing rules

1. Matt is a plumber with limited computer skills. Use plain words, no jargon, and short numbered steps. When Matt has to do something, give him one step at a time.
2. Tell Matt exactly what to click or type. Put anything he needs to copy in a code block.
3. Do the work yourself. Matt's standing OK (4 Dec 2026): you may merge and push to `main` in both repos on your own, but ONLY when all of these are true:
   - every check passes: the full regression (the offline tests, the WebKit checks on iPhone and iPad, the recorded test for the change) and the PIN comparison (`pin-compare.js` against `main`, no differences except known noise checked by eye);
   - the change is for logged-in users only, behind its own switch, and the shared PIN app is unchanged;
   - the undo steps are written down and ready.
   Still stop and ask Matt before:
   - anything that touches the shared PIN app
   - writing to ServiceM8 outside test job 7600
   - deleting anything (including your own test files, unless you list them first)
   - changing prices or GP on existing quotes
   - anything outside the project folders
   After every go-live, tell Matt: what went live, the app version, and the undo.
4. Never put API keys or passwords in notes, chat or the repo.
5. Staff on the shared PIN must never see a change until Matt says so. Always give Matt the undo.
6. Test on previews first, and give Matt exact things to check on his iPhone or iPad.
7. Keep `STATUS.md` short and current: what's live, what's on previews, what you're waiting on, what Matt needs to test. Update it after each job. Never include keys or customer data.
8. Easiest, simplest, quickest way for every step, with the least involvement from Matt. He has put months into this and wants to see the end of the project soon.
   - Prefer solutions that need no accounts, keys, sign-ins or clicks from Matt. Do the work yourself.
   - Only ask him for the approvals the rules require (rule 3).
9. Never ask Matt to close Chrome or other programs (he needs Chrome for the business, and it runs his scheduled Facebook posts). Only if the PC is genuinely short of memory, say so first, with the numbers. Heavy jobs (videos, big price runs) run overnight at low priority as Windows scheduled tasks, never competing with Chrome in the day.

## How things fit together

- Live app: Netlify, built from `main` (a push to `main` goes live within about a minute). It talks to the live server `ipd---proxy-server`.
- Previews: Render static site `ipd-app-preview-pilot` (set to whichever branch is being tested). Previews talk to the test server `ipd-proxy-auth-test`, never the live server.
- Server repo: `ipd-server`. Tests and edit scripts: `C:\Users\Matt\ipd-audit-scripts` (not a repo).

## Keeping the PIN app unchanged

- Everything new is shown only after a login, inside `body.pilot` (CSS) or the `tpl-*-pilot` templates (markup), switched on by `enablePilotUI()`.
- Before any merge, run `pin-compare.js` against `main` on iPhone SE, iPhone 13 and iPad. Only differences Matt has approved are allowed. The Stock screen and text edges show small noise even main against main; check by eye.

## iPhone and iPad

- Text boxes on logged-in screens use 16px text (iPhone Safari zooms in on smaller text and stays zoomed).
- Nothing may be wider than the screen; tab rows wrap. Run `width-check.js` (iPhone SE, 13, 15, 15 Pro Max).
- Logged-in screens block accidental pinch and double-tap zoom.
- Photos are shrunk on the phone, uploaded straight away, queued when offline, and cleared once the server confirms (a thumbnail stays).

## Working habits

- Branch for every change; never commit on `main` directly (merge the branch when rule 3 allows it).
- Heavy recordings (videos, long WebKit runs) one at a time. If the PC runs low on memory and a job is stopped, say so and wait for Matt before starting it again.
- Edit large files with small scripts that use function replacements, not string ones. The file uses Windows line endings.
- Show evidence (screenshots, read-backs) rather than claims.
