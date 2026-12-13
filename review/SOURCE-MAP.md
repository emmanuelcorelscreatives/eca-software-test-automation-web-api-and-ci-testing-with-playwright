# Source and evidence boundary

All six saved scripts, scene descriptions and downloads guided this companion.
The originals are historical inputs, not native run artifacts:

| Lesson | Original | Local implementation / deliverable |
|---|---|---|
|44|[Investigation notes](../modules/09/lessons/44-seeded-defect-challenge/resources/01-defect-notes.md)|[Booking tests](tests/booking.spec.ts), [defensive access](tests/access.spec.ts); two controlled non-security regressions, no access-defect reproduction|
|45|[Risk inventory](../modules/09/lessons/45-coverage-review/resources/01-sample-risk-and-evidence.txt), [worked review](../modules/09/lessons/45-coverage-review/resources/02-coverage-review.md)|[Coverage](COVERAGE.md), distinguish hypothetical inventory and actual new runs|
|46|[Original maintenance plan](../modules/09/lessons/46-maintenance-plan/resources/01-Example-checkout-suite-maintenance-and-handover-plan.txt)|[Maintenance](MAINTENANCE.md), actual file paths and offline recovery; no installs|
|47|[EX inputs](../modules/09/lessons/47-release-recommendation/resources/01-exercise-evidence.md), [model](../modules/09/lessons/47-release-recommendation/resources/02-release-recommendation.md)|[Decision](DECISION.md); hypothetical build42 separate from synthetic booking|
|48|[Start/run record](../modules/09/lessons/48-guided-build-capstone-quality-review/resources/01-Capstone-start-here-and-run-record.txt), [worksheet](../modules/09/lessons/48-guided-build-capstone-quality-review/resources/02-Numbered-evidence-and-decision-worksheet.txt)|[Runner](run.mjs), eight evidence entries, decision/recovery/handover|
|49|[Fictional case](../modules/09/lessons/49-challenge-and-review-capstone-quality-review/resources/01-capstone-review.txt), [model](../modules/09/lessons/49-challenge-and-review-capstone-quality-review/resources/02-release-review.md)|[Solutions](SOLUTIONS.md); role contradiction handled by review, not reproduction|

Application reuse: [booking server](../lab/app/booking.mjs) and
[page](../lab/app/index.html); [lifecycle server](../practice/stage2/server.mjs)
for approved in-process synthetic roles only. New [fixture](tests/fixtures.ts)
selects its own mode, so ambient old LAB flags do not affect these checks.
New [config](playwright.config.ts) is separate from all previous configs.

Earlier source routes remain adequate and unchanged:
[data lifecycle](../practice/stage2/START-HERE.md),
[failure/time/contracts](../practice/stage4/README.md),
[quality](../attachments/l26-l28/START-HERE.md),
[viewport integration](../practice/stage5/START-HERE.md),
[parallel/retry diagnostics](../practice/stage6/START-HERE.md),
[local CI/reporting](../practice/ci-route/START-HERE.md).
They explain how to prepare new learner evidence; their old owner/parent test
receipts are not shipped as if the downloader ran them, nor replayed here.
