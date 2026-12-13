Software Test Automation: Web, API and CI Testing with Playwright — Lesson 47: Release Recommendation
Resource: exercise-evidence.md
Purpose: Hypothetical evidence packet for practicing a scoped release decision.

# Exercise case — hypothetical inputs

Proposed change: enable buyer checkout in candidate build 42. These entries are supplied exercise observations, not the output of a run performed in this lesson.

- EX-1 — In the exercise, the confirmation page says an order is complete; the supported order API reports that order as unpaid after refresh. The mismatch is repeatable in the supplied case. No charge outcome, production frequency, or lost-order finding is supplied.
- EX-2 — A mobile visual comparison shows a small layout shift. The supplied observation reports no blocked checkout control.
- EX-3 — The confirmation check failed on its first attempt and passed on retry. No cause has been established.
- EX-4 — A staging outage interrupted the authorization check. It has no completed result for this candidate.
- EX-5 — The supplied coverage contains no refund-flow check. Whether refunds change in this candidate has not been confirmed.

Exercise assumptions to examine: checkout will be enabled for buyers; the order API is the supported boundary for checking recorded order state. Confirm both assumptions in a real release decision.

Verified course plan date: 2026-11-04