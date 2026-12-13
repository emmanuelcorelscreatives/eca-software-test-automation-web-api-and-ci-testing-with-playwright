# L26 and L28: narrated local quality exercises

These exercises preserve the original lesson scenarios without reaching the public
TodoMVC demo. `/lesson26` serves the receipt form from L26; `/lesson28` is a small
local task list for L28's `Review order` completed-item scenario. They are distinct
lesson pages, not claims of a production checkout or a complete TodoMVC clone.
All data is synthetic. Tests start and close a new loopback app on an OS-assigned
port per test. Browser routing permits only that fixture's exact origin; no public
or production test target is needed or permitted.

## Download-only route

In the Git tree, `attachments/l26-l28/START-HERE.md` indexes five successor
handouts and the source bundle. The supplied handouts provide the complete local
files without a Git checkout. Reference font TTFs and
their license are in `reference-fonts/`; they are not auto-installed. The bundle
excludes runtime/browser/npm-cache prerequisites, which must already be available
offline. The guide's relative link above is for the Git tree; the distributed ZIP
is the extracted lab source and the five handouts travel beside it.

## Learner setup and inputs

From the repository root, use Node 24 and the committed lockfile:

```sh
npm ci --offline --ignore-scripts --no-audit --no-fund
npm test -- lab/tests/accessibility.spec.ts --workers=1
npm test -- lab/tests/visual.spec.ts --workers=1
```

Offline setup requires the pinned Playwright packages already in your npm cache
and Chromium revision **1248** already installed. Set `npm_config_cache` to your
approved cache location and `PLAYWRIGHT_BROWSERS_PATH` to your cached browser
directory if necessary. Tests never download browsers. If offline install fails,
stop and obtain an approved dependency bundle; do not silently fetch an unpinned
version. The axe engine is already vendored with license notices (4.13.0); neither
`@axe-core/playwright` nor an external script service is needed. Our native
Chromium evidence below is **not** execution of the original npm integration.

POSIX examples below set environment variables for that command only. PowerShell:
set `$env:LAB_QUALITY_SCENARIO='missing-label'` (or `'missing-strike'`), run the same
`npm test` command, then `Remove-Item Env:LAB_QUALITY_SCENARIO` before the healthy
comparison. Clear any old `LAB_BOOKING_MODE` flag as well.

## L26 narrated demonstration: a visible caption is not an input label

1. Narrate: “A customer can see Email for receipt, but we must check whether that
   caption actually names the email control.” The healthy page uses
   `<label for="receipt-email">Email for receipt</label>` with a matching input ID.
   Test input: `learner@example.test`; no email is sent and no form is submitted.
2. Run the healthy accessibility command. The test scopes axe to
   `#checkout-review` **after filling** the receipt field. It uses `#receipt-email`
   for setup so a broken label does not stop the test before axe can report it.
   The full JSON attachment retains violations, incomplete results, passes and
   inapplicable rules. Expected: **one passed**. Review the JSON, not just the exit
   code. This is not a whole-document or multi-state accessibility certification.
3. Narrate: “Now replace the semantic label with a visually similar span.” Run:

   ```sh
   LAB_QUALITY_SCENARIO=missing-label npm test -- lab/tests/accessibility.spec.ts --workers=1
   ```

   Expected: **one failed**, exit 1 at `expect(scan.violations).toEqual([])`.
   Observed in the reference run: rule `label`, impact `critical`, target
   `#receipt-email`; the input has no associated label. This is an accessibility
   teaching defect, not a security or vulnerability exercise. The readable caption
   alone does not establish a programmatic accessible name.
4. Solution: restore the `<label for="receipt-email">` element (the default local
   page already contains it); remove the scenario flag and rerun **the same test**.
   Expected: **one passed**. Do not suppress the rule, exclude the field, add an
   unrelated `aria-label`, or change the assertion to accept known violations.
5. The healthy test additionally finds the textbox by its accessible name and
   checks native Tab movement from it to Place order. This is Chromium behavior,
   not proof that a screen reader announced the page correctly.

### Actual observed axe evidence (2026-12-07)

| State | Violations | Incomplete | Pass rules | Inapplicable rules |
| --- | ---: | ---: | ---: | ---: |
| Proper label; field filled | 0 | 0 | 12 | 76 |
| Span instead of label; same field/value/scope | 1 (`label`) | 0 | 10 | 77 |

These are **rule-result counts**, not counts of WCAG criteria or a conformance
score. Engine: unmodified axe-core 4.13.0, direct `axe.run` with default enabled
rules, no custom tags/exclusions, scoped to `#checkout-review`. A zero incomplete
count in this particular scan does not eliminate manual review. No screen reader,
voice control, zoom, high contrast, mobile browser, full checkout flow, outside
region, authorization, or WCAG conformance audit was performed. axe's own help
URLs in its JSON are metadata; the exercise does not navigate to them.

### Independent L26 challenge and evidence record

Before looking at the solution, predict the violation and affected control; run
both states and record: commit, command, state, scope, engine/browser version,
rule ID, node target, impact, observed naming behavior, counts of all four result
categories, artifact location, fix and rerun. Check the `incomplete` list even when
violations is empty. If it contains entries in another environment, record the
specific rule/target and the manual check required; do not relabel it PASS.
Solution criteria: negative fails for `label`, healthy scan is empty of violations,
and named textbox/keyboard assertions pass without weakening the scope.

## L28 narrated demonstration: completed behavior versus completed appearance

1. Narrate: “Use a controlled task and completed state before comparing pixels.”
   The test opens the **local** `/lesson28` route, enters `Review order`, presses
   Enter, checks `Complete Review order`, and asserts one row, checked checkbox,
   `.completed` class, and the visible `Completed` state. No UUIDs or clock values
   appear in the captured component.
2. Run the healthy visual command. It captures only `.todoapp`, not the whole
   browser window. The reviewed reference image is **420 × 172** pixels and shows
   the task text struck through, a checked checkbox, and Completed on the right.
   Expected: **one passed**, zero permitted changed pixels.
3. Narrate: “A CSS regression can preserve the data state but remove its visual
   cue.” Run:

   ```sh
   LAB_QUALITY_SCENARIO=missing-strike npm test -- lab/tests/visual.spec.ts --workers=1
   ```

   Expected: **one failed**, exit 1 at the screenshot assertion. The class,
   checkbox and text assertions still pass. In the reference run, exactly **93
   pixels** differed where the strike-through disappeared. Review expected,
   actual and diff attachments before running another test overwrites reports.
   This negative tests the visual assertion, not a mocked assertion failure.
4. Solution: remove the scenario flag to restore the strike-through CSS, then run
   the same visual test with **no snapshot update**. Expected: **one passed**.
   The original snapshot hash must remain unchanged. Do not bless the broken
   appearance with an update or introduce a tolerance just to turn the run green.

### Reviewed rendering contract

- Playwright 1.64.1, its headless Chromium **156.0.8078.4**, build 1248; Linux x86_64,
  Ubuntu 24.04.5 LTS. No Firefox, WebKit, headed Chrome or device hardware was tested.
- The `Desktop Chrome` Playwright descriptor supplies a Windows-flavored user-agent
  string even though the actual browser process is Linux. This is not a Windows
  test; the native browser process/OS and font contract above govern the image.
- Viewport 800 × 600, scale 1, light color scheme, reduced motion, en-US, UTC.
  Animations disabled and caret hidden in capture; waits for `document.fonts.ready`.
- Installed DejaVu Sans regular and bold. SHA-256:
  - regular: `ae7b7855e115a5966d8b1b3f80f254ccc117ec86f9965e202ee2940453837280`
  - bold: `5c1247acef7f2b8522a31742c76d6adcb5569bacc0be7ceaa4dc39dd252ce895`
- Baseline: `tests/visual.spec.ts-snapshots/completed-item-chromium-linux.png`
  (relative to `lab/`), SHA-256
  `d1495a37525cd5be0585be51804850d9858b257d25fa9ecdfdd808baa5871ff9`.
- `maxDiffPixels: 0`, `threshold: 0`; no masked regions. One component/state only,
  not all viewports, routes, focus states or accessibility requirements.

A platform suffix alone does not make two Linux renderers equivalent. Other OS,
fonts, browser revisions or native checkbox rendering can differ. Keep differences
unapproved until reviewed; do not claim this reference covers them. The example
GitHub workflow explicitly **excludes L28**, running the remaining 15 tests, because
hosted Ubuntu does not yet reproduce this exact reference environment. It is not
hosted CI evidence. L26 still runs in that proposed workflow.

### New-baseline / approved-design-change practice

Normal config sets `updateSnapshots: 'none'` so missing images fail rather than
quietly being created. For an authorized design change in your own disposable
branch, clear all defect flags, establish the rendering contract, then run only:

```sh
npm test -- lab/tests/visual.spec.ts --workers=1 --update-snapshots
```

This is an explicit **candidate creation**, not review approval. Inspect the image
for exact task text, strike-through, checked box, Completed text, full component
bounds, and absence of loading/overlays. Compare old/new in version control; record
why the change is intended. Then rerun without `--update-snapshots` (ideally twice),
retain negative-scenario evidence, and commit only the reviewed affected snapshot
with its test/application change. Never run the update command in the seeded mode.

Independent challenge: explain why asserting `.completed` alone missed the CSS
regression. Identify the diff region without changing thresholds, then restore
the healthy style and demonstrate two unchanged comparisons. Solution criteria:
semantic assertions pass in both states; seeded screenshot fails; restored image
matches the unchanged reference. A new image that merely makes the test pass is
not a solution.

## Artifacts and hand-in

Use the HTML report `playwright-report/index.html`, JUnit
`test-results/junit.xml`, axe JSON and failed trace/snapshot attachments under
`test-results/artifacts/`. Retain each important run before starting another.
Only synthetic content is captured; keep diagnostic access private anyway. Hand
in observed results, not the example counts copied as if they were your run.

Repeat these two checks: `npm test -- lab/tests/accessibility.spec.ts lab/tests/visual.spec.ts --repeat-each=2 --workers=1`
(expected **4 passed** on the reference environment). Both intentional negatives
must exit nonzero; they are not expected-to-fail annotations in the healthy suite.
No service restarts, paid calls, remote jobs, browser downloads, exploit reproduction
or production operations are part of these lessons.
