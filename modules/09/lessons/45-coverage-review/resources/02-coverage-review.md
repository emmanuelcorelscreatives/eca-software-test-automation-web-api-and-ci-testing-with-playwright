Software Test Automation: Web, API and CI Testing with Playwright — Lesson 45: Coverage Review
Resource: coverage-review.md
Purpose: Completed, adaptable example of a risk-ordered review. A hidden browser control is not itself evidence that a server denies unauthorized requests; authorization testing includes direct access attempts. ([wstg.owasp.org](https://wstg.owasp.org/latest/4-Web_Application_Security_Testing/05-Authorization/02-Bypassing_Authorization_Schema/?utm_source=openai))

# Coverage review — sample booking project

Priority | Behavior | Possible impact | Current evidence | Next check | Status

## P1 — Cross-account booking modification
Possible impact: Another attendee alters a reservation or accesses customer data.
Current evidence: The desktop browser check finds no edit control for another attendee; it does not assert rejection of a direct update request.
Next check: In an approved test environment, attempt an update with a lower-privileged role against a test booking owned by another role. Assert denial and verify that the booking is unchanged.
Status: gap

## P1 — Duplicate booking submission
Possible impact: A second reservation or charge.
Current evidence: One successful browser submission is checked against a saved reservation; API coverage checks successful creation and lookup. Parallel tests use distinct records, but no check repeats the same submission.
Next check: In a controlled sandbox, repeat a submission using the supported duplicate-handling contract. Verify the response, reservation count, and payment outcome.
Status: gap

## P2 — Payment sandbox failure and booking state
Possible impact: Misleading recovery or a completed reservation after failed payment.
Current evidence: A stubbed failure produces a retry prompt. The payment sandbox response and final booking state are not checked.
Next check: Exercise a supported payment-sandbox failure, compare its response with the simulated case, and verify booking state before retry.
Status: gap

## P2 — Mobile booking journey in pipeline
Possible impact: Customers cannot finish a booking on a narrow screen.
Current evidence: mobile-chromium is configured; the documented pipeline command selects desktop-chromium. Keyboard and screenshot checks cover desktop states.
Next check: Run the critical journey in mobile-chromium against the controlled build and inspect its pipeline result. Identify any product-specific mobile interaction for a separate check.
Status: gap

## P3 — Decorative confirmation illustration
Possible impact: An unnoticed cosmetic change to the illustration.
Current evidence: The screenshot comparison covers desktop checkout, not the confirmation illustration. In this example, the illustration is decorative and is excluded from screenshot maintenance.
Next check: Revisit the exclusion if the illustration becomes meaningful to the journey or the confirmation page changes substantially.
Status: deliberate exclusion

Review rule: For each entry, confirm that the impact, existing evidence, and next check describe the same behavior. Keep coverage gaps separate from observed failures and confirmed defects.

Verified course plan date: 2026-11-04