# L26 attachment 1 — receipt-form accessibility test

Read [setup and bundle requirements](02-offline-setup.md) first. Use the
[complete source ZIP](../quality-labs.zip); do not paste this handout over a test.
Inside the extracted root:

- `lab/tests/accessibility.spec.ts`: executable test; `lab/tests/fixtures.ts`: isolated server lifecycle.
- `lab/app/quality/checkout.html`: repaired label/input state;
  `lab/app/booking.mjs`: local `/lesson26` route and bounded scenario switch.
- `lab/vendor/axe.min.js`, `LICENSE`, `LICENSE-3RD-PARTY.txt`, `README.md`: exact engine/notices.
- `lab/quality-lessons.md`: narrated walkthrough and coverage contract.

Narration alignment: the saved lesson narrates installing `@axe-core/playwright`,
using `AxeBuilder.include(...).analyze()`, and `page.setContent` with a span followed
by a label repair. That is a separate demonstration, **not the executed native
implementation in this bundle**. This successor instead navigates to a disposable
local route and calls pinned vendored axe-core4.13.0 directly. No unpinned wrapper
install is required or verified. Both preserve the core learning sequence:
render the intended region, inspect it, attach results, assert, repair and rerun.
The bundle starts repaired; the explicit flag reproduces the teaching negative.

Input: `learner@example.test`. Scope: filled `#checkout-review`; input setup uses
`#receipt-email` so a missing name cannot prevent the axe scan. No receipt is sent.
The complete axe JSON is attached before asserting `violations` equals `[]`.

```sh
npm test -- lab/tests/accessibility.spec.ts --workers=1
LAB_QUALITY_SCENARIO=missing-label npm test -- lab/tests/accessibility.spec.ts --workers=1
npm test -- lab/tests/accessibility.spec.ts --workers=1
```

Expected exits: 0, 1, 0. Native observations: healthy 0 violations/0 incomplete/
12 pass rules/76 inapplicable; span negative one `label` violation, critical,
`#receipt-email`, 0 incomplete/10 pass rules/77 inapplicable. These are historical
reference observations; record your actual run in [attachment 3](03-finding-record.md).

Solution: keep the visible text but associate `<label for="receipt-email">` with
the input ID, or clear the negative flag to return to that source. Do not suppress
axe's label rule, hide the input from scope or replace the assertion. Named-input
and Tab-to-button checks run after a healthy scan; they are Chromium assertions,
not a screen-reader, whole-journey or WCAG conformance claim.
