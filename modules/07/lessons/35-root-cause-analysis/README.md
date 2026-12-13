# 35. Root-Cause Analysis

[Course index](../../../../README.md)

## Learning objective

Classify a supplied failure as an application, test, or environment defect and support the classification with evidence.

## Materials

- [tests/booking-diagnosis.spec.ts](resources/01-tests-booking-diagnosis.spec.ts.txt) — Runnable supplied failure for the root-cause demonstration; place in the tests directory of the existing Playwright project.
- [diagnosis-notes.txt](resources/02-diagnosis-notes.txt) — Record a falsifiable classification without confusing an observed failure with its proposed cause.
- [Diagnostic commands](resources/03-Diagnostic-commands.txt) — Copyable commands and Playwright behavior referenced in the demonstration.

## Connected local diagnosis route

[Offline L32–L37 companion](../../../../practice/stage6/README.md) supplies an
isolated configuration, explicit deliberate-failure selections, local inputs,
solutions and expected outcomes. It uses one command-owned loopback backend for
booking workers; original downloads remain unchanged separate examples. Preserve
full source/archive semantics; binary delivery requires later ROOT review.

## Check your understanding

Learners can separate symptoms from causes and direct failures to the appropriate owner.

## Next lesson

Next, learners will investigate a supplied flaky test and remove its underlying cause.
