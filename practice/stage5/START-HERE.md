# Lessons 29–31: responsive booking, keyboard and visual evidence

Keep the directory tree intact. Run from the repository or complete archive
extraction root, **not** from an individual lesson's downloads folder. Use a
disposable offline workstation with Node 24, pre-existing compatible
`node_modules` (see [package lock](../../package-lock.json)), and cached Playwright
1.64.1 Chromium build 1248. Set `PLAYWRIGHT_BROWSERS_PATH` to that local cache if
it is not the default. Use a work copy with writable `test-results/` and
`playwright-report/`. The bundle is not a runtime installer. Check prerequisites:

```sh
node --version
node node_modules/@playwright/test/cli.js --version
```

These version commands check Node and the Playwright CLI, **not** whether its
browser can launch. A browser command or installed-package entry alone is not
runtime proof. If separately checking stock Firefox for manual inspection, run
`firefox --version` on that practice machine and inspect the exit status and
output. On Ubuntu, `/usr/bin/firefox` can be only a launcher for an absent snap;
that is a missing prerequisite, not a failed booking or keyboard check. Even a
successful version result does not prove a graphical/headless session can start.
Stop if the browser is unavailable; obtain an approved prepared environment
rather than installing packages or changing shared services as part of this lab.

Stock Firefox is distinct from Playwright's version-matched browser binaries;
it is neither a substitute for this guide's Chromium build 1248 nor proof of
Playwright Firefox support. If provisioning is separately approved, the full
repository's `lab/README.md` Setup section is the existing prepared-machine
route; this offline bundle requires the already prepared runtime/cache above.
A `--list` result merely collects tests. Browser acceptance requires the
selected test to launch its configured browser and reach the assertions; a
launch failure leaves that behavior unassessed.

[Regular](../../lab/reference-fonts/DejaVuSans.ttf) and
[bold](../../lab/reference-fonts/DejaVuSans-Bold.ttf) reference fonts and their
[license](../../lab/reference-fonts/LICENSE.txt) are included. The screenshots
were reviewed on Ubuntu 24.04.5 x86_64, Node 24.22.3, headless Chromium
156.0.8078.4 (build 1248), with system DejaVu Sans regular/bold matching the
reference files. L30 and L31 explicitly name DejaVu Sans instead of the saved
examples' Arial fallback. Use `fc-match` and compare the regular/bold digests;
merely extracting the reference TTFs does not change system font resolution.
Regular SHA-256: `ae7b7855e115a5966d8b1b3f80f254ccc117ec86f9965e202ee2940453837280`.
Bold SHA-256: `5c1247acef7f2b8522a31742c76d6adcb5569bacc0be7ceaa4dc39dd252ce895`.
No font installation is part of this lab. Other rendering stacks can differ;
use a matching local environment or document and separately review your own
reference images in a scratch copy. Do not overwrite these reviewed files to
hide a regression. L29 uses the original system-ui font without comparing pixels.

Run these commands in a POSIX shell from the root. The function selects only
this lab; use a new `VIEW_RUN` label for every run you want to keep. The fixtures
use inline `setContent` from local files (no origin, server, or external assets),
with browser requests blocked. The original L29 downloads use a `file:` URL;
the original L30 embeds the HTML in the spec. These routes have the same inputs.

```sh
vp() { node node_modules/@playwright/test/cli.js test -c practice/stage5/playwright.config.ts "$@"; }
VIEW_RUN=discover vp 29-responsive --list
VIEW_RUN=responsive vp 29-responsive
VIEW_RUN=keyboard-visual vp 30-keyboard-and-visual
VIEW_RUN=clean vp 31-regression
```

## L29 — two layouts, one journey

Predict which summary each project can see before running. Discovery lists
one `desktop-chromium` and one `mobile-chromium` test, not two results.
[Checkout fixture](demo/checkout.html) uses `max-width: 700px` (inclusive).
The [solution](tests/29-responsive.spec.ts) checks the initial heading, visible
side summary and hidden disclosure at 1280×800; Pixel 5 emulation (393×727 CSS
viewport, DPR 2.75) reverses them and the price is hidden until opening the
native disclosure. Both fill `Alex Rivera` and see `Booking confirmed`.
Expected **2 pass**. In a scratch copy, predict what happens if the disclosure
is open by default; add `open` to `<details>`, rerun L29 under a new label and
expect only mobile's initial hidden-price check to fail. Restore the original
markup. This is a suggested exercise, not an extra reported run. Describe why
another equivalent wide viewport adds little. Same Chromium engine; the mobile
project emulates a device, not a physical-phone check. No persisted booking.

## L30 — keyboard and confirmed panel answer different questions

In [the fixture](demo/booking-review.html), start at `Booking review`. Before
looking at the [solution](tests/30-keyboard-and-visual.spec.ts), write the
expected focus order and after-submit target. Use Tab → guest field → type
`Avery Lee` → Tab → terms checkbox → Space → Tab → confirm → Enter. Form hides;
`Booking confirmed for Avery Lee.` becomes visible and receives focus.
Review the [desktop](baselines/desktop-chromium/booking-confirmed.png) and
[emulated mobile](baselines/mobile-chromium/booking-confirmed.png) `main` images:
heading, Harbor stay, $240, readable name and blue focus outline should be
present; the mobile panel is narrower. Expected **2 pass**. A correct screenshot
alone says nothing about how focus got there. No axe scan, screen-reader test,
full accessibility audit, or backend persistence is performed in L29–31.

## L31 — predict, introduce, diagnose, restore

Use [the starter and solution](tests/31-regression.spec.ts), plus the
[reference card](baselines/review-chromium/review-card.png) (1280×720 viewport,
initial main panel, before interaction). Read only the starter first. Predict
which test catches each change; then run the challenge:

```sh
VIEW_RUN=focus-defect REVIEW_DEFECT=focus vp 31-regression
VIEW_RUN=layout-defect REVIEW_DEFECT=layout vp 31-regression
VIEW_RUN=restored REVIEW_DEFECT=none vp 31-regression
```

Both defect runs are expected to exit **1**; run separately, not chained with
`&&`. The switch edits only the in-memory copy of [review.html](demo/review.html).

| Input | Weak visibility | Keyboard solution | Initial card |
|---|---|---|---|
| `focus`: button leaves sequential Tab order | Pass | Fail at `toBeFocused` | Pass |
| `layout`: summary margin 16 → 72 px | Pass | Pass | Fail with a screenshot size/layout difference |
| `none`: restored | Pass | Pass: Tab focuses, Enter confirms | Pass against the original reference |

Inspect the specific failure in `playwright-report/viewport/<label>/index.html`
and `test-results/viewport/<label>.json`. The raw failure folder under
`test-results/viewport/<label>/` holds the trace and, for the visual failure,
expected/actual/diff PNGs. Use a local report viewer on a disposable loopback
origin if needed (specify `--host 127.0.0.1 --port 0` and stop it afterward).
The screenshots disable animations, hide carets and use CSS pixels, with zero
allowed differing pixels *after* Playwright's color threshold (not byte equality
of PNG encoding). Snapshot updates default to `none`. If building your own
missing reference in a separate clean scratch copy, use `--update-snapshots=missing`
only with the good fixture, inspect it, and repeat without the flag. Never
regenerate references with either defect enabled.

In your record, name the project, viewport/browser/font, inspected image and
exact defect; write predicted and observed assertions, evidence paths, restoration
result and remaining coverage gap. Keep both failures even after restoration.
