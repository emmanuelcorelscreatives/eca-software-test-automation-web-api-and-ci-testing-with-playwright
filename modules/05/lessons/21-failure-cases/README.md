# 21. Failure Cases

[Course index](../../../../README.md)

## Learning objective

Create deterministic simulations for a slow response, malformed payload, and failed request.

## Materials

- [failure-cases.spec.ts](resources/01-failure-cases.spec.ts.txt) — Complete reproducible Playwright example for a slow response, invalid response shape, and failed connection.
- [Failure Simulation Review Checklist](resources/02-Failure-Simulation-Review-Checklist.txt) — A reusable review checklist for keeping dependency failure tests deterministic, bounded, and focused on visible recovery behavior.
- [Failure Cases Run Commands](resources/03-Failure-Cases-Run-Commands.txt) — Commands for running the complete failure-case file or one focused simulation.

## Connected offline Stage 4 route

[Single local L20–L25 route](../../../../practice/stage4/README.md) connects the
boundary exercises with cached tooling and disposable loopback fixtures. Follow
that route's own config and expected outputs; do not combine its files with the
historical standalone servers below. Original downloads remain unchanged.

## Check your understanding

Learners can reproduce important dependency failures and observe how the application responds.

## Next lesson

Next, learners will control date-sensitive behavior where the tested environment supports it.
