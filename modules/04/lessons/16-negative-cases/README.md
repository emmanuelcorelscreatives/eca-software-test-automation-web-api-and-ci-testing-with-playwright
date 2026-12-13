# 16. Negative Cases

[Course index](../../../../README.md)

## Learning objective

Implement API or browser checks for invalid input, authorization denial, and a business conflict.

## Materials

- [demo-server.mjs](resources/01-demo-server.mjs.txt) — A small local booking service with explicit validation, role, and duplicate-id rules for the runnable demonstration.
- [tests/negative-cases.spec.ts](resources/02-tests-negative-cases.spec.ts.txt) — Complete Playwright tests that check each reported rejection and its booking outcome.
- [Run the local negative-case demonstration](resources/03-Run-the-local-negative-case-demonstration.txt) — Start the example service and run its focused test file from an existing Playwright project.

## Runnable repository companion

[Local booking quality suite](../../../../lab/README.md). Run `npm test -- lab/tests/api.spec.ts` from the repository root. The companion verifies validation, conflicts and missing references. It does not implement role denial; the original role exercise is separate.

## Check your understanding

Learners can test how the system rejects invalid, unauthorized, and conflicting operations.

## Next lesson

Next, learners will compare browser success with the outcome actually stored by the system.
