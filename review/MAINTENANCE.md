# Maintain this actual offline suite

Owner acceptance is a learner deliverable, not a claimed live staffing roster.
Assign named suite maintainer and backup, application owner and backup, baseline
reviewer and report custodian before a real handover. Record contacts privately;
never add credentials, cookies, saved state or customer material here.

- Intake: preserve the whole run directory, read `run.json`, `exit.json` and
  matching JSON/HTML result. Record assertion, build/source and synthetic input.
- Fixtures/data: [booking fixture](tests/fixtures.ts) owns a new port0 app per test;
  close discards memory. [Access fixture](tests/access.spec.ts) creates fresh
  roles, verifies `/account`, closes each context; no saved auth files. Never
  replace with shared permanent records or broad deletion/reset commands.
- Locators: [booking tests](tests/booking.spec.ts) name Customer name, Time slot,
  Reserve and status/reference. Investigate intentional label change vs missing
  name; update contract and assertions together, never positional shortcuts.
- Baseline: [reviewed image](baselines/capstone-chromium/booking-panel.png) belongs
  only to the rendering contract in [START-HERE](START-HERE.md). Preserve defects
  and environment hashes before considering design approval. No update is a fix
  for an unreviewed layout regression. `visual-reference` creates **missing**
  images only in a separate clean scratch copy; never use it during a defect.
- Dependency change: separate future approved change; record old/new Node/PW,
  lockfile, browser and release-note review. This offline route performs no
  install or upgrades. Missing browser means stop/unassessed, not relaxed checks.
- Recovery: [RECOVERY](RECOVERY.md), fresh labels and controlled mode only. No
  old evidence overwrite, service changes, baseline mass refresh or real target.
- Cadence: inspect every new run including skips/retries; review gaps weekly
  during active learner work and after relevant fixture/design/dependency changes.
  Do not imply an always-running monitor.

Decision log to complete: date, reviewer, exact source/build, proposal, decision,
reason, evidence and follow-up. Reject shared records and tolerance increases
unless independent reviewed evidence justifies a scoped alternative. Next
improvement: verify the highest-risk untested boundary from COVERAGE.md under
an explicitly approved scope, not merely add more viewport names or retries.
