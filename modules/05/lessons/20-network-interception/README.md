# 20. Network Interception

[Course index](../../../../README.md)

## Learning objective

Intercept and stub one specific network dependency while leaving unrelated application behavior live.

## Materials

- [tests/network-interception.spec.ts](resources/01-tests-network-interception.spec.ts.txt) — Complete Playwright test that stubs one fruit-list request and checks that the page document remains live.
- [Run the focused test](resources/02-Run-the-focused-test.txt) — Execute the interception example from the existing Playwright project directory.

## Connected offline Stage 4 route

[Single local L20–L25 route](../../../../practice/stage4/README.md) connects the
boundary exercises with cached tooling and disposable loopback fixtures. Follow
that route's own config and expected outputs; do not combine its files with the
historical standalone servers below. Original downloads remain unchanged.

## Check your understanding

Learners can isolate a dependency without mocking the entire application.

## Next lesson

Next, learners will simulate slow, malformed, and failed dependency responses.
