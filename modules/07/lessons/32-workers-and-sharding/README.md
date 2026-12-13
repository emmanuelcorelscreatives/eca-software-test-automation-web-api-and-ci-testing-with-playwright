# 32. Workers and Sharding

[Course index](../../../../README.md)

## Learning objective

Run a selected test group in parallel or across shards without shared-data collisions.

## Materials

- [tests/parallel-ownership.spec.ts](resources/01-tests-parallel-ownership.spec.ts.txt) — Runnable, test-scoped record-ownership exercise for comparing one worker, two workers, and shards.
- [playwright.parallel.config.ts](resources/02-playwright.parallel.config.ts.txt) — Select only the ownership exercise and enable individual-test distribution without changing the existing project configuration.
- [Ownership run commands](resources/03-Ownership-run-commands.txt) — Run the selected group serially, with two workers, and in two simultaneous local shards.

## Connected local diagnosis route

[Offline L32–L37 companion](../../../../practice/stage6/README.md) supplies an
isolated configuration, explicit deliberate-failure selections, local inputs,
solutions and expected outcomes. It uses one command-owned loopback backend for
booking workers; original downloads remain unchanged separate examples. Preserve
full source/archive semantics; binary delivery requires later ROOT review.

## Check your understanding

Learners can scale execution while preserving data ownership and deterministic results.

## Next lesson

Next, learners will use retries as diagnostic evidence rather than a way to hide instability.
