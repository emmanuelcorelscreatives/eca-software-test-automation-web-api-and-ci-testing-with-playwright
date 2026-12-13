Software Test Automation: Web, API and CI Testing with Playwright — Lesson 43: Challenge and Review: CI and Reporting
Resource: failure-report.md
Purpose: Completed model report for the exercise case, including an explicit pending acceptance check.

# Failure report — exercise build B

Run identity: Controlled practice case CI-43. For a real rerun, add the actual Actions run reference, commit, and target environment.

Affected journey: Guest checkout through order confirmation, chromium project.
Check: `tests/checkout.spec.ts:31:5` — `guest checkout › shows an order confirmation`.

Expected: The status message contains `Order confirmed`.
Observed: The exercise record shows `Payment could not be completed` at `tests/checkout.spec.ts:48:49`.

Business impact: A guest reaching a payment error instead of confirmation may be unable to complete a purchase in this controlled build. If reproduced in the intended release environment, guest purchases and customer trust are at risk. This record does not establish production impact, order persistence, or a charge.

Next diagnostic step: Inspect the failed checkout action and its payment or order-submission response in the available test evidence. Compare the exercise build's configured test-payment data with the endpoint's expectations; correlate application logs using a request identifier if available. Determine why the page showed the payment error. Do not assign a root cause from this assertion alone.

Separate evidence-access issue: The HTML report is in `playwright-report/`, but the original workflow attempted to upload `reports/playwright/`. Its no-files warning means no report artifact was uploaded for the exercise run. This warning occurred after the failed test and does not explain the checkout status message.

Correction and reason: Change the upload step's `path` from `reports/playwright/` to `playwright-report/` to match the configured reporter output. Leave the failing assertion unchanged.

Repeat acceptance check: Pending; no repeat-run outcome is supplied in the case. Against the same controlled build and inputs, verify that installation completes, the checkout test runs, and an authorized reviewer can open the uploaded report. Record the new test outcome and actual run reference alongside the original observation. An uploaded artifact alone would verify the reporting correction, not checkout recovery.


Verified course plan date: 2026-11-04