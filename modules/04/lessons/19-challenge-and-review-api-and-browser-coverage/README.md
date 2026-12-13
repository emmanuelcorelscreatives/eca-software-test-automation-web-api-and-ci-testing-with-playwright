# 19. Challenge and Review: API and Browser Coverage

[Course index](../../../../README.md)

## Learning objective

Demonstrate that the suite detects an incorrect backend result even when the interface displays success.

## Materials

- [checkout-consistency.spec.ts](resources/01-checkout-consistency.spec.ts.txt) — Complete reference test that compares a successful checkout interface state with the stored order outcome.
- [challenge-commands](resources/02-challenge-commands.txt) — Reproducible command sequence for the seeded failure demonstration and healthy comparison.
- [Stage 3 backend-mismatch evidence worksheet](resources/03-Stage-3-backend-mismatch-evidence-worksheet.txt) — Structured evidence record for reproducing, reviewing, and explaining the challenge result.
- [Sixty-minute challenge checklist](resources/04-Sixty-minute-challenge-checklist.txt) — Time-boxed independent practice plan and completion criteria.

## Runnable repository companion

[Local booking quality suite](../../../../lab/README.md). Follow the deliberate `stored-pending` exercise to observe one purposeful stored-state failure, then rerun without the switch. Do not weaken the assertion.

## Check your understanding

Learners have evidence that their suite catches incorrect backend outcomes hidden behind successful UI feedback.

## Next lesson

Next, learners will intercept a specific network boundary without replacing the entire system.
