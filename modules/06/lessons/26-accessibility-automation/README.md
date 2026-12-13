# 26. Accessibility Automation

[Course index](../../../../README.md)

## Learning objective

Run a targeted automated accessibility check and classify its findings without claiming complete accessibility coverage.

## Materials

- [tests/checkout-accessibility.spec.ts](resources/01-tests-checkout-accessibility.spec.ts.txt) — Complete, intentionally failing practice test. Install @axe-core/playwright in an existing Playwright project, run this file, inspect its attachment, then replace the span with a label as demonstrated. Playwright documents targeted axe scans and test attachments. ([playwright.dev](https://playwright.dev/docs/accessibility-testing?utm_source=openai))
- [Accessibility scan commands](resources/02-Accessibility-scan-commands.txt) — Commands for installing the integration, running one test with an HTML report, and opening that report. Playwright documents the test and report commands. ([github.com](https://github.com/dequelabs/axe-core-npm/blob/develop/packages/playwright/README.md?utm_source=openai))
- [Finding record](resources/03-Finding-record.txt) — A compact record for scoping and classifying an actual scan result. Axe documents violation impact, node targets, and failure summaries; incomplete results require separate review. ([github.com](https://github.com/dequelabs/axe-core/blob/develop/doc/API.md?utm_source=openai))

## Runnable local lesson companion

[Native accessibility and visual exercises](../../../../lab/quality-lessons.md)
provide the same lesson scenario on a disposable loopback page, exact setup and
inputs, actual observations, a purposeful negative and repair, and coverage
limits. L26 uses cached axe-core directly, not the original npm wrapper. L28 uses
a reviewed environment-specific local task-list image, not the public demo.
[Reviewed successor handouts and offline source bundle](../../../../attachments/l26-l28/START-HERE.md)
provide the attachment-only route. These are local successors for future guarded
delivery, not evidence that the original downloads were replaced. Original
resource files remain unchanged separate examples.

## Check your understanding

Learners can use targeted automation to find reviewable accessibility issues without overstating its reach.

## Next lesson

Next, learners will test focus, labels, and critical actions without using a pointer.
