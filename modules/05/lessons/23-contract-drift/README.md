# 23. Contract Drift

[Course index](../../../../README.md)

## Learning objective

Implement a compatibility check that identifies a meaningful difference between a mock and a representative real response.

## Materials

- [Inventory mock compatibility example](resources/01-Inventory-mock-compatibility-example.txt) — Runnable reference service, initially stale mock, focused Playwright compatibility test, and commands for the lesson demonstration.

## Runnable local shared-mock exercise

[Fixture-managed L23 companion](../../../../practice/lesson23/README.md) uses
cached dependencies and an OS-assigned loopback port. It verifies that the browser
and compatibility check consume the same mock and contrasts missing-price and
well-shaped wrong-state failures. Original resource bytes remain unchanged; this
is a separate local source companion, not a replaced attachment.

## Connected offline Stage 4 route

[Single local L20–L25 route](../../../../practice/stage4/README.md) connects the
boundary exercises with cached tooling and disposable loopback fixtures. Follow
that route's own config and expected outputs; do not combine its files with the
historical standalone servers below. Original downloads remain unchanged.

## Check your understanding

Learners can prevent convenient simulations from drifting away from the real dependency contract.

## Next lesson

Next, learners will build payment or inventory failure coverage with selective, contract-aware mocks.
