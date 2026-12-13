# 36. Guided Build: Parallelism and Flake Diagnosis

[Course index](../../../../README.md)

## Learning objective

Identify and remove the underlying cause of a supplied flaky test.

## Materials

- [Booking collision lab](resources/01-Booking-collision-lab.txt) — Complete local application and two supplied flaky tests for reproducing, diagnosing, and repairing shared-data collisions in an existing Playwright project.
- [Flake repair evidence record](resources/02-Flake-repair-evidence-record.txt) — Keep the observed failure, causal explanation, focused repair, and acceptance condition together.

## Connected local diagnosis route

[Offline L32–L37 companion](../../../../practice/stage6/README.md) supplies an
isolated configuration, explicit deliberate-failure selections, local inputs,
solutions and expected outcomes. It uses one command-owned loopback backend for
booking workers; original downloads remain unchanged separate examples. Preserve
full source/archive semantics; binary delivery requires later ROOT review.

## Check your understanding

Learners have repaired a flaky test by addressing its underlying data, synchronization, test, application, or environment cause.

## Next lesson

Next, learners will stress the repair through repeated isolated and parallel runs.
