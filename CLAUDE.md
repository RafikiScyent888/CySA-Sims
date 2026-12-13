# CySA+ Sims — project context

Read with `/root/.claude/CLAUDE.md`, which sets the rules and wins over this file: push to GitHub after each verified change,
AAA contrast on painted pixels, the royal palette, the program footer.

## What this is

A static dashboard (`index.html`) of 22 CySA+ performance-based practice simulations, each its own HTML page (five of them in
`SOC Analyst Simulation - ...` folders). `sim-common.js` draws the "Back to Dashboard" bar on every sim; `cwp-easier-reading.js`
is the program's Easier reading button (shared with 33 sites, key `cwp-easier-reading`). GitHub Pages serves `main`.

**Exam code: CS0-004** (the owner, 13 December 2026: "change CySA to CS0-004"). The dashboard, the README and the Log Analysis
lab said CS0-003 until then; Log Analysis's "Objective 1.2" is the doc's "Analyze indicators of potential malicious activity", a number
the owner's CS0-004 score report confirmed (see the CySA-questions repo). The answer key PDFs and the docx name no exam code.

## AAA contrast, footer, phone layouts, outside code (12-13 December 2026)

The owner, 12 December 2026: "Yes, start with CySA Sims and fix the footers" (the first site of the accreditation fixes).

- **Contrast.** Every page has `<style id="aaa-contrast">` just before `</head>`. Light pages take the same hues deeper (buttons
  `#0d47a1` blue, `#1b5e20` green, `#8e1414` red, white lettering over 7:1; text `#0a3a85`, `#0f4221`, `#7f1111`, greys `#444`);
  dark pages take them lighter, mostly by resetting their `:root` colour variables (muted `#cbd5e1`, blue `#a8d4ff`/`#c4e0ff`,
  green `#86efac`, red `#fecaca`, amber `#fcd34d`). A few colours written into the markup or scripts were changed in place.
  - A button that can't be pressed yet is solid silver with dark lettering and a dashed edge, never faded (Attack Lifecycle,
    SOC Simulation, Log Analysis Prev/Next/Submit, Web Server Verify). IOC Triage's locked parts are no longer faded: a dashed
    edge marks them and their words say when they unlock. Log Analysis's not-chosen options, once answered, are no longer grey at
    half strength.
  - Real faults found on the way: SOC Simulation's current step number went dark on dark once that step was completed; Phishing's
    close cross was black on the blue panel header; Botnet's "Nodes Inspected" counter sat under the floating Easier reading button.
- **Footer.** `<footer id="cwp-footer">` with the program's full wording at the end of every sim, styled by
  `<style id="cwp-footer-style">` (its own navy band, white lettering, so it reads the same on light and dark pages). On Botnet it
  sits inside `.main-content` after the Submit bar (the page is one row of columns). The dashboard has its own footer, same words.
- **Phone layouts.** Botnet, Environmental SLA, OWASP Workbench and Log Analysis were full-screen column layouts that left a phone a
  sliver and could not scroll; under 860px they now stack and scroll (Botnet's topology lines are hidden there; the zone labels stay).
  Kill chain, IT Help Desk, Web Server and Phishing ran off the side of a phone; under 700px they wrap.
- **Outside code.** Nothing loads from a CDN. Font Awesome 6.4.0 is in `vendor/fontawesome-6.4.0/` (Log Analysis, Phishing).
  Log Analysis's Tailwind is compiled once into `vendor/log-analysis-tailwind.css` from its own settings in `tools/tailwind/`;
  if its Tailwind classes change, from the repository root:
  `npx tailwindcss@3.4.19 -c tools/tailwind/tw.config.js -i tools/tailwind/tw.in.css -o vendor/log-analysis-tailwind.css --minify`
  (it rebuilt byte for byte on 13 December 2026). The stray "[cite: 1]" in its header is gone.

Known, not changed: Kill chain's stages are dragged and dropped, which not every phone supports.

## Checks: `verify/` (need Playwright and Chromium; not needed to run the site)

`verify/all.sh` runs them all over `verify/pages.txt` and the dashboard, and exits non-zero on any failure.
- `aaa-detail.mjs SITE PAGE [desk|phone|both]`: AAA on painted pixels as the page opens (every text run, the page shot with the
  glyphs hidden and transitions stopped, the pixels under each run sampled); lines a scrolling box hides are skipped, and with a
  modal open only the modal's text is measured.
- `aaa-click.mjs SITE PAGE`: the states a first view never sees: an answer in every dropdown, then every button, tab, radio,
  checkbox and pressable card, one at a time, measured after each press (alerts dismissed, animations finished first), then
  Easier reading on.
- `footcheck.mjs SITE PAGE...`: one footer, the exact wording, inside the window when scrolled to, not covered, not cut off, full
  width; desk and phone. `--plant=missing|words|covered|clipped` (all four caught).
- `covers.mjs` (no words under the Easier reading button or the Back bar; caught Botnet's counter), `wide.mjs` (nothing wider than a
  390px phone, and since 13 December 2026 no text pushed off the LEFT edge at desk or phone, which no scrollbar can reach: calibrated on
  Security+ Sims' SSH Keys, where a footer in a centred flex row did it), `csspairs.mjs` (every CSS colour rule against its likely ground: a candidate list, not proof).
- Since 13 December 2026 (found while doing Core 1 Sims): `aaa-detail.mjs` also skips text off the page and text covered by an opaque
  layer or a dimming backdrop (measuring the uncovered part of a partly covered line), counts a layer as a modal only for its part on
  screen (a closed side panel parked off screen took 90% of a phone and blanked the measurement), measures only a `<dialog>` opened with
  `showModal()`, and counts a line below the window as under a window-wide dimming backdrop unless it sits in a layer above it.
  `covers.mjs` also finds anything under the page's own layers pinned at the top (a sticky header, a fixed button) as the page opens.
  Each was calibrated with planted faults (see Core-1-Sims' CLAUDE.md). Every page here passed the new versions on 13 December 2026
  (all 23 pages, as they open and after every press).
- `overlap.mjs` (13 December 2026, from the Core 2 Sims pass): no words hidden by the page's own layout as it opens, desk and phone,
  the whole page a window at a time: a line drawn over by another part of the page in the normal flow, or running past the edge of a
  box that hides its overflow and doesn't scroll (scrolled-out lines and ellipses don't count). It found two live faults here, fixed
  the same day: Endpoint Behavioral Analysis's process table was wider than its card, which cut off the User and Start columns even on
  a desk (the columns now share the width by content, long paths wrap, and each table scrolls sideways in its own area on a phone); and
  Web Server Vulnerability's three server cards squeezed onto one row on a phone, a few letters of log per line (one card to a row now:
  the 13 December phone fix had lifted their 300px minimum but not given each a row). Plants `--plant=under` and `--plant=cut` caught.
  It hit-tests what is painted, so an overlay label that lets clicks through is not "hidden".
  `aaa-detail.mjs` also measures a line covered only along its top or bottom edge on the rows left showing, and trims a partly covered
  line to the outermost layer over it (calibrated in Core-2-Sims).
- Calibrated on the pages as they were: the sweeps found every failure listed above; the click checker's first false alarms (text
  caught mid-fade, text behind a modal's backdrop, a native dropdown list drawn over the page) were each fixed in the checker and
  the real failures still caught.
