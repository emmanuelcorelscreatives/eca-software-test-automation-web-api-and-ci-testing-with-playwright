# 11. Cleanup

[Course index](../../../../README.md)

## Learning objective

Implement cleanup that removes owned test records without altering unrelated data.

## Materials

- [cleanup-registry.ts](resources/01-cleanup-registry.ts.txt) — Provides a reusable registry that deletes only exact, ownership-verified test records, confirms absence, and attaches unresolved cleanup failures.
- [booking-fixture.ts](resources/02-booking-fixture.ts.txt) — Shows how to capture created identifiers immediately and guarantee cleanup through fixture teardown.
- [reset-test-run.mjs](resources/03-reset-test-run.mjs.txt) — Provides a dry-run-first recovery procedure for records left by one exact test run.
- [cleanup-commands](resources/04-cleanup-commands.txt) — Collects the focused test, report, dry-run, and controlled recovery commands used in the lesson.
- [cleanup-safety-checklist](resources/05-cleanup-safety-checklist.txt) — Provides an acceptance checklist for safe automated cleanup and controlled environment recovery.

## Runnable synthetic local lifecycle

[Connected L8–L13 offline route](../../../../practice/stage2/START-HERE.md) reuses
adequate original fixture/cleanup code and supplies disposable local contracts,
inputs, defensive checks and expected outcomes. Its synthetic role-state factory
is not a real sign-in or assignment system. Historical downloads are unchanged.

## Check your understanding

Learners can clean up safely and recover their test environment without damaging unrelated records.

## Next lesson

Next, learners will combine fixtures, roles, creation, and cleanup into an isolated multi-user design.
