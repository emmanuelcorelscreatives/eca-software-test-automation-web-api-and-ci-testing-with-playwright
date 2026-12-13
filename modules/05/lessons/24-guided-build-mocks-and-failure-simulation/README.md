# 24. Guided Build: Mocks and Failure Simulation

[Course index](../../../../README.md)

## Learning objective

Implement a deterministic unavailable-payment or unavailable-inventory scenario and assert the application's recovery behavior.

## Materials

- [Local payment recovery exercise](resources/01-Local-payment-recovery-exercise.txt) — Complete files for reproducing the controlled failure and recovery test.
- [Playwright implementation references](resources/02-Playwright-implementation-references.txt) — Primary documentation for the demonstrated routing, server, assertions, attachment, and report behavior.

## Connected offline Stage 4 route

[Single local L20–L25 route](../../../../practice/stage4/README.md) connects the
boundary exercises with cached tooling and disposable loopback fixtures. Follow
that route's own config and expected outputs; do not combine its files with the
historical standalone servers below. Original downloads remain unchanged.

## Check your understanding

Learners have a controlled dependency-failure scenario that verifies meaningful application recovery.

## Next lesson

Next, learners will challenge the recovery path and test whether a stale mock conceals a real mismatch.
