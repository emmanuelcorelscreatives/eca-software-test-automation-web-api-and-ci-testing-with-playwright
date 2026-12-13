# 12. Guided Build: Fixtures and Data Lifecycle

[Course index](../../../../README.md)

## Learning objective

Build isolated fixtures that prepare and clean up data for multiple authorized user roles.

## Materials

- [Booking fixture example](resources/01-Booking-fixture-example.txt) — Complete role-aware fixture for a practice application whose approved member and agent accounts can create and delete their own bookings. Match the documented application contract before running.
- [Stage 2 build comparison](resources/02-Stage-2-build-comparison.txt) — Preserve the original acceptance condition and review fixture ownership after editing.

## Runnable synthetic local lifecycle

[Connected L8–L13 offline route](../../../../practice/stage2/START-HERE.md) reuses
adequate original fixture/cleanup code and supplies disposable local contracts,
inputs, defensive checks and expected outcomes. Its synthetic role-state factory
is not a real sign-in or assignment system. Historical downloads are unchanged.

## Check your understanding

Learners have role-aware fixtures that own their setup and cleanup lifecycle.

## Next lesson

Next, learners will vary execution order and access conditions to expose hidden coupling.
