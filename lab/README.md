# Runnable local booking quality suite

This companion repairs the missing integrated runnable target. It builds on the
synthetic booking examples in lessons 3 and 16–18. Original lesson downloads are
preserved unchanged: they remain independent examples, **not** files to paste over
this project. No external TodoMVC, account, cloud service, secret or payment is
needed. Run commands from the **repository root**.

## Setup

Install Node.js 24 (`.nvmrc`) and npm, then:

```sh
npm ci
npx playwright install chromium
npm test
```

On a new Linux practice machine, Chromium may require OS libraries; with that
machine's administrator approval use `npx playwright install --with-deps chromium`.
Do not change services or install system packages on a shared production host.
The lockfile pins Playwright 1.64.1 and its dependency tree. Never use an unrelated
system Chrome as a silent substitute for the pinned Chromium.

For other environments, use `npm test -- --grep-invert L28` (15 checks) and
follow the [L28 baseline guide](quality-lessons.md) separately.

Expected normal result: **16 passed** on the L28 reference environment, exit 0. Reports: `playwright-report/index.html`,
`test-results/junit.xml`. Failures additionally retain traces beneath
`test-results/artifacts/`. View locally with `npx playwright show-report`; use
`npx playwright show-trace <path-to-trace.zip>` for a failure trace. Artifacts may
contain entered values and response bodies; use only synthetic data and restrict
artifact access. Generated reports and dependencies are intentionally Git-ignored.

## Isolation and reset

Each test fixture starts a new server on `127.0.0.1` with an OS-assigned ephemeral
port (`listen(0)`). It owns a fresh in-memory store and closes its server in
`finally`. No shared fixed ports, production endpoints, persistent disk writes,
static authentication files, or global delete/reset endpoints are used. Two
workers and a 120-second suite limit bound execution; retries are zero. Tests do
not depend on execution order. Closing each fixture discards its store; this is
an in-process persistence boundary, **not proof of durability across restarts**.
The duplicate rule is exact trimmed synthetic name + slot, not real slot capacity.

## Map from lessons to runnable checks

| Lessons | Companion implementation / evidence |
| --- | --- |
| 2–7 scope, setup, locators, waiting, meaningful journey | `web.spec.ts`: role/label locators and user-visible confirmation; no fixed sleeps |
| 8, 10–13 fixture/data lifecycle | `fixtures.ts`: test-scoped server/store and unconditional teardown, independent repeatable data |
| 14–19 API, negatives, cross-layer checks | `api.spec.ts`: create/read equality, invalid body, malformed JSON, body bound, duplicate, missing ID; `web.spec.ts`: browser-created reference read back through real API |
| 20–21, 24 failure simulation | One test intercepts only `/api/bookings`, then removes the mock and verifies real-service recovery |
| 26, 28 accessibility/visual | [Native L26/L28 practice](quality-lessons.md): scoped axe scan, keyboard check, reviewed component snapshot and negative comparisons |
| 27, 29 keyboard/viewport | Keyboard-only form submission and 390px no-overflow check |
| 32 parallelism | `npm test -- --repeat-each=2 --workers=2`; isolated stores prevent record collisions |
| 33–35 diagnostics | Zero retries, retained failure trace, readable HTML/JUnit output; deliberate mismatch below |
| 38–43 CI/reporting/gates | `.github/workflows/playwright.yml`: lockfile installation, pinned browser, bounded job, read-only permissions, artifact retention, no credentials |
| 44–49 capstone | Controlled functional mismatch with healthy comparison; evidence and release exercise below |

Not yet implemented here: real role/authentication state and authorization-denial
checks, deterministic-time scenarios, contract compatibility, full-site accessibility,
other-platform visual baselines, multi-browser matrix, deliberately flaky retry
exercise, or a full capstone covering functional + authorization + visual defects.
Scoped axe, keyboard and viewport checks do **not** establish accessibility
conformance, and the reviewed screenshot applies only to its documented environment. Use the original separate lesson examples for these
concepts; do not claim this companion proves all 49 lesson objectives.

## Bounded runs and deliberate defect exercise

```sh
npm test -- lab/tests/api.spec.ts
npm test -- lab/tests/web.spec.ts
npm test -- --repeat-each=2 --workers=2
npm test -- --shard=1/2
npm test -- --shard=2/2
```

Expected normal totals: API 9, core web 5, L26/L28 one each, repeated whole suite 32. Both shard commands
are required for full coverage; do not call a single shard a full run.

Exercise: prove that UI confirmation alone cannot establish the saved outcome.
Run this in a disposable local shell (POSIX syntax):

```sh
LAB_BOOKING_MODE=stored-pending npm test -- lab/tests/web.spec.ts -g 'browser confirmation'
```

PowerShell equivalent:

```powershell
$env:LAB_BOOKING_MODE='stored-pending'
npm test -- lab/tests/web.spec.ts -g 'browser confirmation'
Remove-Item Env:LAB_BOOKING_MODE
```

Expected: **one failed**, nonzero exit; UI says `Booking confirmed`, but the final
stored-record assertion receives `status: pending` instead of `confirmed`. This
is a purposeful failure and must not be hidden with `test.fail`, retries, or
`continue-on-error`. Inspect the HTML report and trace before another run overwrites
them. Solution: remove the defect switch (POSIX `unset LAB_BOOKING_MODE`; PowerShell
as above) and repeat the same test. Expected **one passed**. Do not weaken the
stored-state assertion. The switch is only a local teaching injection, never a
production feature or permission to modify a real backend.

Write a short evidence record: command, commit, OS/Node/npm/Playwright versions,
expected and actual result, UI value, saved value, assertion location, report/trace
path, correction, and remaining gaps. Release decision: block for the demonstrated
stored-state mismatch; require healthy rerun evidence after repair. A healthy local
run alone is not a full release recommendation.

## CI and challenge review

The supplied workflow is a proposed GitHub Actions example, not evidence that a
hosted CI job ran. It tests this exact checked-out local application on PRs or
manual dispatch; it does not deploy/publish or access staging. It excludes L28
until the reference rendering environment is reproduced and verified in hosted CI. `stored_defect=true`
on manual dispatch intentionally makes cross-layer tests fail. Upload uses
`!cancelled()` so test failures still leave protected diagnostics; it does not
turn the failed test job green. There are no secrets or `pull_request_target`
events. Review artifact access policies before enabling it in your own repository.
The historical lesson-43 worksheet deliberately has an incorrect upload path;
keep that exercise input as-is and compare its proposed repair to this working
`playwright-report/` + `test-results/` configuration.

Independent challenge (20–30 minutes): add a test for a trimmed guest name, assert
that the service stores the normalized name, then prove a duplicate with outer
spaces is rejected without changing the saved record. Use only a fresh local
fixture. Solution criteria: 201 then 409, normalized read-back, original reference
unchanged, standalone run and two repeats pass. Do not merely assert `response.ok()`.
