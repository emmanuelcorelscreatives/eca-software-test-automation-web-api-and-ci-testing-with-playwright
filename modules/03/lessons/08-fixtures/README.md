# 8. Fixtures

[Course index](../../../../README.md)

## Learning objective

Create a Playwright fixture that shares explicit setup without introducing execution-order dependence.

## Materials

- [Delivery fixture](resources/01-Delivery-fixture.txt) — Complete reusable fixture file for the demonstration.
- [Delivery fixture tests](resources/02-Delivery-fixture-tests.txt) — Complete test file showing explicit fixture requests and independent assertions.
- [Fixture run commands](resources/03-Fixture-run-commands.txt) — Run both tests, then run each test independently from the project root.

## Runnable synthetic local lifecycle

[Connected L8–L13 offline route](../../../../practice/stage2/START-HERE.md) reuses
adequate original fixture/cleanup code and supplies disposable local contracts,
inputs, defensive checks and expected outcomes. Its synthetic role-state factory
is not a real sign-in or assignment system. Historical downloads are unchanged.

## Check your understanding

Learners can centralize setup while preserving visible ownership and test independence.

## Next lesson

Next, learners will reuse approved authenticated sessions without exposing or misusing credentials.
