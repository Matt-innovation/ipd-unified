# STATUS — ipd-app

Last updated: 2 Dec 2026

## Live (main, on Netlify)
- Shared PIN app unchanged for staff without a login.
- For people with a login (private `?pilot=1` address): home page, Ask Old Mate, quote tabs, Notes & photos, Staff Kiosk, Suppliers, Social Media, Systems health (owners), labour costs to ServiceM8, iPhone width fixes.

## On the preview (`preview-all` at ipd-app-preview-pilot)
`preview-all` = `three-texts` + `markup-guide` + `materials-line`.
- Summary tab: three boxes — Job description, Invoice description (the client sees this), Notes / concerns for the diary.
- No accidental pinch or double-tap zoom on logged-in screens (iPhone and iPad).
- Markup guide screen (home page button): bands with GP %, calculator, owner-only editing, "price never drops at a band edge" rule (switchable).
- Materials allowance card at the top of the Labour tab: cost ex/inc GST, markup % or $, the guide's suggestion, GP shown; the client sees one line with the sell price only.
- Labour lines are labelled "Labour" (not "Reece") on the Summary tab.

## Waiting on Matt
- Test the preview, then OK to merge each branch (three-texts, markup-guide, materials-line).
- Before merging claude-notes: `_redirects` blocks CLAUDE.md and STATUS.md on Netlify (check the live address after the merge).

## Matt to test (iPhone first)
1. Close any old preview tab, open https://ipd-app-preview-pilot.onrender.com/?pilot=1 in Safari, and log in.
2. Quote → Labour: Materials allowance — cost 550, ex GST; check the suggested markup and the sell price; Add; check Summary shows one "Materials" line.
3. Quote → Summary: scroll down to the three boxes; send to job 7600; check Details, Billing and Diary in ServiceM8.
4. Pinch and double-tap: the screen should not zoom.
5. Home → Markup guide: try the calculator.

## 20 Nov 2026
- New branch `client-terms` (also in `preview-all`): client quote page `quote.html` + approved terms `terms/ipd-terms.txt` (v1, QBCC 1141791), version history in `terms/ipd-terms.json` and `terms/history/`. Edit terms only with `ipd-audit-scripts/terms-version.js record "what changed"`.
- 23 Nov 2026: terms **v2** (Matt): payment key term reworded; clause 11 now "Concrete and hard surfaces" (hard surfaces extra unless listed); v1 kept in history. Address shows "Servicing Brisbane" (page, PDF header and footer). Payment schedule shows only when a quote has stages (server `stages` field; deposit + stages = total). Signed record shows terms version + date; a quote signed under an old version keeps showing that version. Tech entry of stages: planned, not built. 46 phone/iPad checks pass. Preview only.
- Not on the live Netlify site (main unchanged).
- 23 Nov 2026: branch `client-photos` (in `preview-all` 8271d79): **Send to client** box on the logged-in Summary tab (PIN staff unchanged) + **photos & mock-ups** (Take photo / Photos or file / From this job; caption; Photo or Mock-up; whole quote or a line; order; offline-safe). Limits 12 per quote, 4 per line (Matt). Mock-up label: "Mock-up. For illustration only, final layout may vary." Quote page: gallery, line thumbnails, full-screen viewer (swipe, pinch, double-tap), PDF photos page. Tests: client-quote-check 102, cq-app-check 58, notes-check 42 pass. Preview only.
- 23 Nov 2026: branch `client-details` (in `preview-all`): Part B Phase 1 item 1. Client details READ from ServiceM8 (job client name, job address, job + client contacts; GET /client-quote/job/:n/client). Tech can change name, phone, email and add contacts (max 6) for that quote only; job address always from ServiceM8; what ServiceM8 said is kept with the quote. Client page/PDF show name + job address only. Saving back to ServiceM8 NOT built (needs Matt OK). Tests: client-quote-check 116, cq-app-check 83, notes-check 42.
- 23 Nov 2026: branch `quote-drafts` (in `preview-all` 6c03d6f): Step A quote drafts on the phone (logged-in only; per job, per person; restore on reopen with price-change check; Clear/Start new keep a copy). Tests: drafts-check 48, cq-app-check 83, client-quote-check 116, notes-check 42, quote-check-pilot 72, home-check 54, width-check 60 screens, materials-check 23, layout ok. pin-compare main vs preview: PIN screens identical (only a toast caught mid-fade). LAUNCH target: within 3 days (by Thu 26 Nov) — see chat plan.

## 23 Nov 2026 (evening) — built while Matt was away (all PREVIEW ONLY, each behind a switch that is OFF on live)
Preview server switches now on: CLIENT_QUOTE, PRODUCT_LINKS, QUOTE_STAGES, QUOTE_ALERTS, QUOTE_OPTIONS, QUOTE_VERSIONS, SWMS_PROMPTS (+ REPORT_PROBLEM on by default; REPORT_PROBLEM=off turns it off). Live server: none of these set. Nothing merged to main. No ServiceM8 writes.
Full check: `node ipd-audit-scripts/regress.js` (13 suites + PIN comparison) — EVERYTHING PASSED after each piece.

Choices made without Matt (safest sensible default — change any of them):
- Report a problem: Home tile + Settings button, logged-in only; saved in our DB (collection problem-report) and emailed to PROBLEM_EMAIL or the owner login; 10/hour/person; owners can list.
- Product links (Matt's answers: KC + approved sites; I add 3 Sheet columns; find spec sheets; nothing auto-ticked): approved sites list in client-quote.js (APPROVED_SITES_DEFAULT, override APPROVED_LINK_SITES), includes reecegroup.com.au; hand links must be https, open, and not redirect off the site; sites that block checks (401/403/429) allowed if approved; 5 per line / 20 per quote; bundle lines match by name/tags only (no ServiceM8 bundle-part read yet). Sheet columns + Apps Script change = Google step for Matt: ipd-audit-scripts/reports/knowledge-sheet-columns-steps.txt (my Drive connection can't edit that Sheet). Spec sheets for approval: reports/spec-sheet-candidates-for-approval.txt.
- Stage entry: "This is a staged job" tick (off by default); stages cover total less deposit; Split 50/50 and 40/40/20; link only made when it adds up; kept per job on the phone.
- Alerts: to the link maker + all owners; phone push if turned on, else email (same as Staff Kiosk); first client open (staff preview excluded) and signing; in the background; recorded as "alert" events.
- Versions: same person within 10 min = one version; a send/link starts a new one; saved ~20 s after changes; warning if someone else saved the same job in the last 30 min; second Send to SM8 within 7 days asks first (reads our own records only); never merged or deleted.
- Options: Required / Optional (starts unticked) / Optional (starts ticked); independent extras only (no "choose one of" groups yet); not allowed with staged quotes; quoted total = required + ticked; server recomputes at signing and stores options + declined; Send to SM8 still sends all lines.
- SWMS: keyword rules for 8 high-risk work types (height >2 m, trench >1.5 m, asbestos, confined space, gas, mobile plant, traffic, demolition/structural) in index.html SW_RULES; advice only, asks once before sending if unanswered; answers kept with drafts/versions and on the client quote record (staff only). No ServiceM8 badge (needs OK).
Waiting for Matt: Day 1 launch OKs (merges to main, live switches); Knowledge Sheet columns (Google step); spec sheet approval; text/email sending service; Work Order move + diary copy; SWMS badge in ServiceM8; LINE_PRODUCTS on live; test database expires 11 Dec 2026; calendars/leave/push.


## 24 Nov 2026 — "accepted" alert also goes to the scheduling inbox (PREVIEW ONLY)
- Accepted (signed) client quotes: alert to the link maker + owners (as before) AND an email to the scheduling inbox, default info@innovationplumbing.com.au. Email has job number, client, address, contact, who signed and when, total, deposit, stages, options chosen / not chosen, photo permission, who made the quote, and a link to the signed quote (staff view `quote.html?staff=1#id`, not counted as a client open). Says nothing was changed in ServiceM8.
- "Opened" alerts unchanged (link maker + owners only, never the inbox).
- Setting: owners only, app Settings → Your login → "📬 Accepted quotes email". Saved in our database straight away (no redeploy); every change kept (collection cq-setting). Blank = no scheduling email. No saved value → SCHEDULE_EMAIL env → info@. Server: GET/POST /client-quote/settings.
- Still behind QUOTE_ALERTS (off on live). Tests: client-quote-check.js 171, new sched-check.js 9; full regress passed (PIN comparison: only the known Stock toast after re-runs).
- Test sign on job 7600 (preview) 24 Nov ~10:22 am: quote 2a9a88e8-5435-448c-9760-b079ebb8e2d7, both options ticked, total $3,160.50, deposit $632.10; "opened" emailed to the 2 owners, "accepted" to the 2 owners + info@.

## 24 Nov 2026 — LAUNCH OK #2 DONE: app merged to main (Netlify), Matt's OK
- Netlify (no API access from here, checked by behaviour): live site = main byte-for-byte; main--site exists; claude-notes--site and preview-all--site = Netlify "site not found" although both were pushed many times (no branch deploys); /STATUS.md and /CLAUDE.md 404. Merged tree has no CLAUDE.md / STATUS.md; sw.js unchanged.
- Checks first: full regress EVERYTHING PASSED (PIN comparison: Stock toast only).
- main 4e57fca -> merge commit f1de95d (= preview-all eb327dc). Live at ~01:03 UTC (11:03 am Brisbane). Publishes index.html, quote.html, terms/ (new).
- After deploy, real live app + live server, WebKit iPhone SE and iPhone 13, PIN user, read only: PIN screen shown, search "tempering valve" 20 results, no errors, PILOT_UI false; PIN / Home / Search / Quote / Settings screenshots 0.000% different from before the merge.
- No live switches changed (waiting for OK #3).
- UNDO: Netlify -> Deploys -> the deploy of main@4e57fca -> "Publish deploy" (then Netlify locks auto publishing; unlock it after the fix). And `git revert -m 1 f1de95d` + push main so the next build doesn't republish it.

## 24 Nov 2026 — Training course built (PREVIEW ONLY, TRAINING_MODE=on on the preview server; not set on live)
- Server training.js (9499189), app 7a4abde. Tests: training-check.js 55, client-quote-check.js 173; full regress passed (PIN comparison: Stock toast only on clean runs; an occasional font-timing run shows the same tiny numbers as before any training code existed).
- Scripts to record: C:\Users\Matt\ipd-audit-scripts\reports\training-video-scripts.html (one page per video; regenerate with `node make-training-scripts.js` — it reads the same sections as the app).
Choices made without Matt (safe defaults — change any):
- Old guide fixes: labour rates now read from the app's own rates for everyone (same text while rates are 229/160/195/100/88). Home list = today's tiles and "AI Assistant" → "Ask Old Mate" only for logged-in staff; the shared-PIN guide text is unchanged (PIN rule) — switching the PIN guide too needs Matt's OK.
- Sections follow the switches and roles: Safety only with SWMS_PROMPTS, Client details + Send to client with CLIENT_QUOTE, Notes with NOTES_MODE, Kiosk/Suppliers/Social with any of them, Markup guide with GUIDE_MODE; Stock orders for owners + techs only. Hidden sections don't block the next one. On live today that is 12 of 14 (no Safety; Kiosk etc. shown).
- No video link yet → "Video coming soon" and the watched tick isn't needed (so staff aren't blocked). With a video: "I watched the video" is a tick box (honour system, no watch tracking).
- Owners = role Owner (or Manage users). Owners: Team progress (everyone, done/total, next section), Unlock (do it without the one before) and Reset (clear that section's ticks; later completed sections stay complete). Every change kept as an event with who and when; nothing deleted. Video links: YouTube → youtube-nocookie embed, Vimeo (incl. unlisted hash); https only; every change kept, newest wins.
- Practice mode: yellow banner, job fixed to 7600, its own draft per person (the real draft is put away and comes back on Stop), survives closing the app. Send to SM8 and stock orders are pretended on the phone (never reach the server); Notes & photos and Social photos can't be added; client links are allowed but marked PRACTICE (job 7600 only, PRACTICE banner on the client page, no alerts or emails); saved versions off; every other save (kiosk requests, report a problem, users…) is blocked with "Practice mode: nothing is saved or sent". Reading, search and Old Mate work.
- Some steps tick themselves (logged in, started practice, Reece/bundle/labour line added, practice send, practice client link, asked Old Mate); every step can also be ticked by hand.
- Limit: 3000 progress changes per person (stops runaway taps).
- Going live later needs Matt's OK: merge server + app to main, then TRAINING_MODE=on on live.

## 2026-11-24 ~1:50 pm: training course LIVE (Matt's OK)
- Server main = merge 1daca0e (previous 624ab86), deploy dep-dc2gc3dbedkc73avgnc0. App main = merge dbe9e36 (previous f1de95d) on Netlify.
- Live server env: TRAINING_MODE=on (was not set), deploy dep-dc2ghlu7bikc738k93eg. Nothing else changed (24 keys; LINE_PRODUCTS, SWMS_PROMPTS still not set).
- Checks before each merge: full regress passed (client link box timed out once, passed 137/137 on re-run and in the second full run). PIN app on real Netlify + live server, iPhone SE/13: 0.000% after each of the three steps. /training/* = 401 without login.
- Live shows 13 sections to owners/techs, 12 to office (no Safety while SWMS_PROMPTS is off). No video links yet on live -> "Video coming soon", watched tick not needed.
- Undo: (3) delete TRAINING_MODE on live + redeploy; (2) git revert -m 1 dbe9e36 in ipd-app, push main; (1) git revert -m 1 1daca0e in ipd-server, push main.
- Next (plan only, waiting for Matt): AI-made training videos, trial video 1.

## 2026-11-24: Azure unused
- Matt stopped the Azure setup. A free Azure account exists in his name, but nothing was created in it (no budget, no Speech service, no keys) and the command-line sign-in was cancelled before it finished.
- The Azure command-line tool and ffmpeg 9.1 are installed on this PC. Training-video voices now use a free voice engine on this PC (no accounts or keys); videos are hosted inside ipd-app, not YouTube.

## 2026-11-24 ~4 pm: training videos made on this PC (preview only)
- No accounts, keys or YouTube. Voice: Kokoro (free, on this PC). Recording: app on a simulated iPhone against a local test server; Trainee login + dummy code; nothing sent anywhere. Maker: `ipd-audit-scripts/video` (README there).
- Videos live in the app: `training/videos/*.mp4` + `training/videos.json` (built-in video wins over a pasted link). App preview-all f656981; training checks 58/58, full regress passed, PIN app unchanged.
- Video 1 trial (3:01, 4.9 MB) in two voices: A = George (British, in the course), B = Michael (American, `training/videos/01-login-voice-b.mp4`). Waiting for Matt to pick and approve; then videos 2-14 get made the same way on the preview. Removing the unpicked file needs his OK (a deletion).
- Not on live until Matt OKs a merge to main.
- ~5 pm update: video 1 remade sharp (Matt found the first one unclear on his PC). iPhone 390x844 recorded at 3x inside a 1296x3072 video, H.264 CRF 19, 12 MB for 3 min. George voice only; voice B removed (Matt: "George only"). On a PC the course shows it up to 84% of the screen height (never past real size); on a phone 62% of the height with a full-screen button. App preview-all b88a467; training checks 60/60, full regress passed, PIN app unchanged. Waiting for Matt's look before making videos 2-14.

## 2026-11-25: all 14 training videos made (preview only)
- Matt approved video 1 (George). "G'day" changed to "Hi" in every script and caption. All 14 made the same way: George only, sharp settings (1296x3072, H.264 CRF 19), 5.6 to 13.4 MB each, 1 to 3 minutes each, every tap checked (no missed taps).
- Voice and quality are set in one place: `ipd-audit-scripts/video/settings.js` (`voice`, `speed`, `crf`). Change it there and run `node make-all.js` to remake.
- The first try to make all 14 in one go was stopped by Claude Code because the PC ran low on memory (Chrome was using about 4 GB). They were then made one to three at a time, which worked.
- Defaults I picked (Matt said not to ask):
  - Videos 10 (stock review) and 11 (Ask Old Mate) show where Old Mate's answer appears, but no real answer: the preview server has no AI key, and nothing was sent to live. No made-up answers. With Matt's OK, one question could go to the live Old Mate and these two could be remade with real answers.
  - Video 12 uses an example notice and three made-up suppliers ("Example Plumbing Supplies" etc., 07 0000 000x), not real businesses.
  - Video 7 shows the client page with a made-up client ("Practice Client", 1 Practice St).
- App bug found and fixed on the preview only: opening the Staff Kiosk hid the Suppliers and Markup guide screens, so they came up blank (`setKTab` hid every `.k-panel` in the app). Fixed so it only touches the kiosk's own tabs. Needs Matt's OK to go live.
- Course text fixed on the preview (server training.js): the Materials allowance is on the Quote screen's Labour tab, not the Summary tab.
- Seen while recording, not changed (for Matt to decide): in practice the toast still says "Quote sent to ServiceM8!" even though nothing was sent; the green "sent" banner is hard to read on the orange practice background.
- Checks: training course 59/59 (updated: with all 14 built in there are no link boxes, so paste-a-link is only checked when a section has none), full regress passed (client link box timed out once, passed 137/137 on re-run); app preview-all 9dba59a, server preview-all f597894. PIN app unchanged.
- Not on live until Matt OKs a merge to main.

## 2026-11-26: practice pop-up fixed, video 10 with a real Old Mate review (preview only)
- Practice mode: the pop-up after Send to SM8 now says "Practice only, nothing was sent" (was "Quote sent to ServiceM8!"). The message on the quote is now dark green on solid white with a green border, 14px (contrast 9:1; was pale green on see-through, hard to read on orange). Real (non-practice) sends unchanged.
- Stock order AI review: Old Mate's markdown marks (##, **, ---) were shown as-is (also on live). Now shown as headings and bold. Preview only.
- Matt's OK: one test question per video (10 and 11) to the live Old Mate, read-only, nothing to ServiceM8, no client data. Tool: `ipd-audit-scripts/video/ask-live.js` (refuses to ask twice; saved answers in `video/ai-answers`; the recording plays the saved answer and never sends anything).
  - Video 10: /ai-review of one line (15mm Compression Tee, have 1, target 3, order 2). Good answer; video remade (8.3 MB). Video 5 remade too (shows the new practice message).
  - Video 11: /ai-ask "Minimum fall for a 100mm sewer drain?" Answer NOT used (kept in work/ai-requests/11-oldmate-ai-ask-NOT-SUITABLE.json): it says our own quick reference is wrong, and has "number not verified" gaps twice. Video 11 left as before. Waiting for Matt to pick a different question.
  - Found: the app's Standards quick reference (live, index.html "DN100 drain grade 1 : 100", and server ai-quick-reference.txt) says DN100 1:100; Old Mate's sources say 1.65% (about 1 in 60) minimum, with 1:100 possibly only as a reduced grade. Not changed; Matt to check against AS/NZS 3500.2.
- Checks: training course 61/61 (new: practice pop-up text, message contrast). Full regress all passed except the client link box check, which fails some runs with a timeout and passes others (137/137 on a solo run); that area wasn't changed. Test now waits for the new contact instead of 200 ms. PIN app vs live: only the known Stock screen fade timing.
- App preview-all 64cf713. Not on live until Matt OKs a merge to main.

## 2026-11-27: Matt's field quote "isn't live"
- Checked: live app (Netlify, ?pilot=1 and PIN) = main, loads; live server ipd-proxy-server up (health ok, 0.3 s, not asleep, Reece CSV loaded, starter plan); no "not live" message exists in app or server code (main or preview).
- Live server logs: no /send-quote since 26 Nov (only a stock order 26 Nov 04:30 UTC). So Matt's send never reached the server.
- Most likely cause (not proven; reading live course records needs a DB read that was refused): practice mode from the training course left on on his phone (logged-in ?pilot=1 only). Practice fakes Send to SM8 with "PRACTICE: nothing was sent to ServiceM8. On a real job this adds N lines…", locks the job number to 7600, and keeps the practice quote in a separate practice store, so Stop brings back the earlier real quote and NOT the practice lines.
- Recovery on live today: the practice quote is still on his phone (practice store, job 7600). Stop practice, then re-enter the lines for the real job and send (or use the PIN app). After the merge below: Course → Start practice (his lines come back) → "Make it a real quote" → type the job number → Send.
- Fixed on preview (app 'preview-all'): "Make it a real quote" button (Quote screen strip + practice sent message), moves the lines to a real quote with no job number, practice stops, earlier real quote kept, practice copy kept; app opened with practice on for over 2 hours (or from before this change) asks "Practice mode is still on… NOT sent to ServiceM8". Checks: training 67/67, full regress EVERYTHING PASSED, PIN unchanged.
- Needs Matt's OK: merge to main (this + the practice pop-up wording + earlier preview items).

## 2026-12-01: ON THE PREVIEW, waiting for Matt to type his OK to go live (live unchanged since 30 Nov evening)
- Preview: app 2026-11-30h (ipd-app preview-all 814d22f), server preview-all 8a2b1f0. Both are deployed to the preview.
- One GP base rate per job type: 55% maintenance, 45% construction, 45% hot water. Owners edit it, staff see it. The separate price target and client-side limit are gone; the server keeps them equal to the base rate, so older app copies keep working. 🎯 Add uplift brings prices up to the base rate and no further. A discount (ladder or manual) is offered only above it, otherwise "No room to discount". Offer discounts is off by default. The chip is green at or above the base rate, red below.
- No more resets: a new version never reloads mid-use; a "New version ready, Tap to update" banner shows instead (it updates by itself only in the first 30 seconds after opening). After any reload you are back where you were: job, step, tab, scroll and draft. Drafts autosave every 4 seconds, and photo markings are kept.
- Calm scrolling: a tapped step bar stays put, content above no longer pushes the page, the top bar no longer hides, no scroll boxes inside scroll boxes, 44 px buttons, clean swipes, and the box you type in stays visible.
- Home Screen icon: the cause was that the icon has its own storage with no login, so it opened the PIN app. Fixed: the logged-in app uses manifest-pilot.json (start ./index.html?pilot=1); the new address is /app/; the PIN screen shows "Open the new app" on devices that used a login; the version is on the login screen and in the menu. PIN app unchanged.
- Videos 01 and 04 remade (William); both passed make-checked. Video 04's script now taps the visible Edit button (the hidden swipe one broke the recording).
- Full regression 1 Dec, nothing else running (ipd-audit-scripts/reports/regress-2026-12-01.log): EVERYTHING PASSED (new screens 851, client quote 173, link box 137, course 67, uplift examples 63, options 26, widths 60 screens; PIN app vs live: only the known Stock fade).
- Waiting on Matt: type his OK to merge preview-all to main in both repos (app + server). No new live switches are needed.
- Undo after the merge: revert the merge commits on main (Netlify and Render redeploy by themselves).
- Next, after the merge (preview only): ipd-audit-scripts/reports/queued-roles-bundles-kpis-reports.md.

## 2026-12-01 (later): LIVE, then the client summary view on the PREVIEW
- LIVE (Matt: "yes, push to main in both repos now, new features on for logged in users only"): server main 68bd9be (deployed, live), app main 5ed297b (Netlify serves 2026-11-30h; /app/ and manifest-pilot.json 200). These are the base rate, no resets, calm scrolling, the Home Screen icon, and videos 01/04. No new switches. Live /client-quote/status is unchanged. The PIN page still uses manifest.json. Undo: revert 68bd9be / 5ed297b on main.
- PREVIEW ONLY: branch client-summary (merged into preview-all: server 69598e7, app 1c89ab0, APP_VERSION 2026-12-01a), switch CLIENT_SUMMARY=on on the preview server only (off on live).
  - Quotes built from products and labour show the client the Scope of Work and the total. The products, hours and rates become one "Materials and labour, as per the Scope of Work" line.
  - Bundles keep their own line; sections keep theirs, and their own Show breakdown tick still works. Options stay itemised. Deposit, stages and GST are exact.
  - "Show full breakdown to the client" tick: quote-level and off by default. Owners only for now; the "Show breakdown to the client" access tick comes with the per-person access ticks (queued). The server refuses anyone else.
  - The tick is kept with drafts and versions, and the version differences say which view was sent. Resending makes a new link and a new version; the old link is kept.
  - The staff preview has a blue "View: Summary / Full breakdown" label. The PDF, the signed record, the accepted alert and the scheduling email follow the view.
  - The app warns when the Scope of Work is empty. A photo on a merged line goes with the whole quote.
  - Course: Send to client section. Video 07 remade (the only video showing the client page). The worked examples are in reports/summary-view-examples.md.
  - Checks: summary-view-check.js 16/16 (offline worked examples), newfeat-summary 52/52 (iPhone 13, iPad, desktop, video). Full regression (reports/regress-2026-12-01b.log): EVERYTHING PASSED (new screens 902).
  - Undo: CLIENT_SUMMARY=off on the preview server, or revert the merge on preview-all.
- Next (preview only): reports/queued-roles-bundles-kpis-reports.md (roles and access, including the "Show breakdown to the client" tick).

## 2026-12-04: LIVE: Preview before sending + bundles inside scopes (standing OK; app 2026-12-04c, app main f920c71, server main 2ab8490)
- Guided quote: Job, Photos, Scopes, Price, Review, Preview, Send. Preview = server builds without saving (POST /client-quote/preview), Not sent yet, Back to edit, tap a part to jump; Edit and resend after sending. Switches QUOTE_PREVIEW, BUNDLE_ABSORB on live.
- Tests: preview-send-test.js iPhone/iPad 21/21; guided, scopes, reliability, Home Screen, server tests, PIN compare (Stock toast noise only), width check 60/60. Worked examples: ipd-audit-scripts/reports/preview-send-2026-12-02/.
- Undo: QUOTE_PREVIEW and/or BUNDLE_ABSORB off on live + restart; or revert the merges.
- Also live 4 Dec: GUIDED quote (GUIDED_QUOTE on). Videos 03-09 for guided+preview: 03 done; 04 recording; then 07, 05, 06, 08, 09.

## 2026-12-04: GUIDED quote READY on the preview (branch guided in both repos; waiting for Matt's OK)
- Page by page: Job, Photos, Scopes, Price, Review, Send; sticky step bar, Back/Next, hint, More options; Show everything = scopes screen. Server d889cf1, app 8b0b236 (2026-12-04a). GUIDED_QUOTE=on on the preview server only.
- Tests: guided-quote-test.js iPhone 21/21, iPad 21/21 (28 taps, <=8 controls per page); screenshots reports/guided-quote-2026-12-02/.
- Videos 03-09 for guided: scripts ready, recording STOPPED (low memory) at 04; training/videos/04-quote.mp4 in the app working copy is a broken partial file (not committed). Restart only when Matt says.

## 2026-12-03: SCOPES quote screen LIVE (Matt's OK; server main c90b787, app main 6240bb6, 2026-12-03b; SCOPES=on live, logged-in only)
- A quote is a list of scope cards (a scope = a labour and materials section). Old 9-step screen one tap away per phone. Server ffb2b00+7bf64bb, app 02fa0ff+b85ee88 (2026-12-03b). Videos 03-09 remade (old scripts kept as *-9steps.js).
- Tests: scopes-app-test.js iPhone 12/12, iPad 12/12 (21 taps for two scopes); scopes-server-test.js 6/6. Preview: SCOPES=on on the preview server.
- Go live: merge scopes into main in both repos + SCOPES=on on live. Undo: SCOPES off (instant) or revert the merges.

## 2026-12-03: RELIABILITY fix LIVE (Matt's OK; server main e6d73e4, app main cc12d91, 2026-12-03a; live: one materials load, 170 MB, search <1.2 s)
- Cause of "couldn't contact the server" 2 Dec 4:01 pm: live server out of memory (512 MB, Render oomKilled). Hourly product-search refresh downloads the whole ServiceM8 materials list with no guard; overlapping searches each started their own download.
- Fix: server srv 6911031 (one shared download, search never waits, slim suggestions, /health warms). App f939a98 (2026-12-03a, logged-in only): retries for reads, connection dot, products/bundles saved on the phone, warm on open.
- Tests: ipd-audit-scripts/reliability-server-test.js (old 12 downloads / new 1), reliability-app-test.js (iPhone 11/11, iPad 11/11). Undo: revert the merge on main in each repo.
- Next: scopes rebuild (branch scopes), behind a switch.

## 2026-12-02: Home Screen icon fix LIVE (Matt's OK 2 Dec; app main b542280, 2026-12-02b; live check 14/14)
- Cause: the icon starts with empty storage; if iOS saved the PIN app's manifest (it was swapped by script after load) or the login check was slow, it opened the PIN app ("old version").
- Fix (app 2026-12-02b, preview-all e2770c6): new address /?app=ipd with its own manifest (manifest-ipd.json, id/start_url /?app=ipd), one manifest link set before anything reads it; on the new address the login always shows, never the PIN app. /app/ and ?pilot=1 lead there. PIN app unchanged.
- Checks: ipd-audit-scripts/home-icon-check.js (local 18/18, preview 14/14). Undo: revert the merge on main.

## 2026-12-02: LIVE demo test passed (iPhone 26/26, iPad 26/26)
- Logged in as Matt on live, job 7600, practice off; whole demo path incl. client sign. Recordings and list: ipd-audit-scripts/reports/live-demo-02dec/ and demo-ready-02dec.md.
- Left on live: 2 Accepted emails to info@, 5 test photos in job 7600 diary, 6 job 7600 client links, 3 Done "Demo test" tasks. Nothing sent to ServiceM8 as a quote.
- Still to check on a real device: Home Screen icon, Tasks push (iOS 16.4+, from the icon).

## 2026-12-02: client summary view LIVE (Matt's OK 2 Dec)
- Merged preview-all into main (server 029b608, app efa3db0, APP_VERSION 2026-12-01a). CLIENT_SUMMARY=on on the live server (added to tools/set-live-switches.js). Logged-in users only; shared PIN app unchanged.
- Full breakdown tick: owners only until the per-person access ticks (queued roles build).
- Undo: CLIENT_SUMMARY=off on live (quotes go back to every line), or revert 029b608 / efa3db0 on main.
- Next: queued build (reports/queued-roles-bundles-kpis-reports.md), preview only.
