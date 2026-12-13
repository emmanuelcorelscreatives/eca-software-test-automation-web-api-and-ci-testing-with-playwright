# 37. Challenge and Review: Parallelism and Flake Diagnosis

[Course index](../../../../README.md)

## Learning objective

Demonstrate that the repaired test remains stable across repeated isolated and parallel runs.

## Materials

- [Parallelism challenge run record](resources/01-Parallelism-challenge-run-record.txt) — Record the Stage 6 repaired test, the three challenge configurations, actual outcomes, and a reviewable stability conclusion.

## Connected local diagnosis route

[Offline L32–L37 companion](../../../../practice/stage6/README.md) supplies an
isolated configuration, explicit deliberate-failure selections, local inputs,
solutions and expected outcomes. It uses one command-owned loopback backend for
booking workers; original downloads remain unchanged separate examples. Preserve
full source/archive semantics; binary delivery requires later ROOT review.

## Check your understanding

Learners have repeatable evidence that the repaired test remains stable in isolation and under parallel execution.

## Next lesson

Next, learners will run the suite in a pipeline against a controlled application build.
