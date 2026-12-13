# 45. Coverage Review

[Course index](../../../../README.md)

## Learning objective

Produce a prioritized list of important untested areas and the residual risk associated with each.

## Materials

- [sample-risk-and-evidence.txt](resources/01-sample-risk-and-evidence.txt) — Provides the worked example’s risk map and descriptions of its checks and execution scope. Playwright’s documentation distinguishes fixtures, projects, API checks, visual comparisons, and CI runs. ([playwright.dev](https://playwright.dev/docs/test-fixtures?utm_source=openai))
- [coverage-review.md](resources/02-coverage-review.md) — Completed, adaptable example of a risk-ordered review. A hidden browser control is not itself evidence that a server denies unauthorized requests; authorization testing includes direct access attempts. ([wstg.owasp.org](https://wstg.owasp.org/latest/4-Web_Application_Security_Testing/05-Authorization/02-Bypassing_Authorization_Schema/?utm_source=openai))

## Check your understanding

Learners can describe what the suite does not prove and prioritize the most consequential remaining uncertainty.

## Next lesson

Next, learners will document how fixtures, locators, baselines, and recovery procedures should be maintained.

## Runnable offline capstone companion

Use the [complete capstone route](../../../../review/START-HERE.md) for actual
local setup, inputs, exercises, expected outcomes and worked solutions. Original
downloads remain unchanged; fictional case packets are not local run evidence.
