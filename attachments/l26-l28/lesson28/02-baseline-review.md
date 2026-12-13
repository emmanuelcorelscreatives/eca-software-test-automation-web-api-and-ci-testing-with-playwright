# L28 attachment 2 — baseline review, negatives and limitations

Read [test/scenario](01-visual-baseline-test.md) and the bundled
`lab/quality-lessons.md`. Do not run the update command merely to hide a failure.

## Exact reference assets and environment

- Playwright1.64.1; actual headless Chromium156.0.8078.4/build1248;
  Ubuntu24.04.5/Linux x86_64; Node24.22.3/npm11.19.1 in the recorded native run.
  No Windows, headed, Firefox, WebKit or real mobile-device execution claim.
- 800×600 viewport, scale1, en-US, UTC, light scheme/reduced motion; animations
  disabled, caret hidden; document fonts ready before capture.
- App requests system DejaVu Sans regular/bold. Exact unmodified reference TTFs
  and original license are included in `lab/reference-fonts/`; use its README
  to verify resolved files. Extracting them does not install fonts or make other
  renderers equivalent. Do not modify a shared host to satisfy this exercise.
- Regular SHA256: ae7b7855e115a5966d8b1b3f80f254ccc117ec86f9965e202ee2940453837280
- Bold SHA256: 5c1247acef7f2b8522a31742c76d6adcb5569bacc0be7ceaa4dc39dd252ce895
- Reviewed `lab/tests/visual.spec.ts-snapshots/completed-item-chromium-linux.png`:
  420×172, SHA256 d1495a37525cd5be0585be51804850d9858b257d25fa9ecdfdd808baa5871ff9.
- Vendored axe4.13.0 and licenses are included for L26, but the L28 screenshot
  assertion is native Playwright, not an axe visual-design scan.

## Review record (complete from your run)

- Revision/bundle hashes, actual renderer/version and font resolution:
- Command and input/state; expected/actual exit:
- One completed `Review order` row and full component visible?:
- Checked checkbox, strike-through and Completed label correct?:
- Loading, overlay, clipping, font fallback, animation or caret artifact?:
- Expected/actual/diff paths and specific changed region:
- Intended design change, application regression or unstable environment?:
- Baseline hash unchanged after negative and healthy recovery?:
- Reviewer reasoning, correction and remaining uncertainty:

Normal solution: clear `missing-strike`, retain healthy CSS, and compare again.
Independent exercise: explain how semantic checks passed with a missing visual
cue, point to the diff region, and demonstrate two healthy comparisons using
`npm test -- lab/tests/visual.spec.ts --repeat-each=2 --workers=1`.
Do not loosen thresholds or automatically approve an environment mismatch.

For a separately approved design change in your own disposable branch, clear all
scenario flags and create a candidate with only this focused command:
`npm test -- lab/tests/visual.spec.ts --workers=1 --update-snapshots`.
Inspect old/new images, explain every difference, confirm behavioral assertions,
then rerun without the flag. Candidate generation is not approval. Commit only
the affected reviewed reference together with its intended application/test
change. Never update all screenshots or update while the negative flag is set.

The screenshot covers one local component/state, not all routes, viewports,
keyboard/focus states, native checkbox styles, fonts or accessibility needs. The
Windows-like UA from Desktop Chrome does not change the actual Linux renderer.
The Git CI example excludes L28 until hosted rendering equivalence is verified;
no hosted test or delivery was performed. The narrated hosted TodoMVC example
and heading-red variant were not run; these attachments report only the local
strike-through experiment, scoped axe scan and precise native coverage.
