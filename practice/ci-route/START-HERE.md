# Lessons 38–43: local build, reporting and release evidence

Extract the whole bundle, preserving paths. From its root (or the repository
root), use a disposable offline workstation with Node 24, existing
Playwright 1.64.1 dependencies matching the [lockfile](../../package-lock.json),
and cached Chromium build 1248. Set `PLAYWRIGHT_BROWSERS_PATH` to the cache if
needed. Check `node --version` and `node node_modules/@playwright/test/cli.js --version`.
No packages, browser or system services are installed by this route. Use a
work copy with writable `test-results/`. Never input credentials or URLs.

These commands are **local** analogues, not GitHub Actions. The original
hosted examples and policy are retained; no new workflow is enabled. Each
browser test owns a disposable `127.0.0.1` server on an OS-assigned port,
checks `/health`, allows requests only to that origin and closes it on teardown.
Each command refuses to overwrite an existing run label. Use fresh labels on
repeat. All examples are synthetic; no account, order storage or payment exists.

## L38 — prove what the browser tested

```sh
node practice/ci-route/run.mjs build build-01
```

Predict where source becomes the tested build. [The runner](run.mjs) copies
[booking HTML](src/booking.html) into that run's `dist/index.html`, fingerprints
it, then invokes only [the booking test](tests/booking.spec.ts). Open
`test-results/offline-ci/build-01/build.json` and verify its SHA-256 against
`dist/index.html` using `sha256sum`. HEAD, if available, is checkout context,
not a clean-tree assertion; the served hash is directly asserted against the
recorded build. Compare the `native-engine` attachment to your browser setup.
Expected **1 pass**, with readiness, hash match, and `Not booked` → `Booking confirmed`.
The [server](server.mjs) reads the built file before binding; a missing build
is setup failure, not fallback to live traffic. The saved example installs on
an Actions runner and tests that runner's own build; neither hosted execution
nor deployed environment coverage is provided here.

## L39 — decide what should run; do not enter a secret

Use the [original workflow](../../modules/08/lessons/39-secrets-and-environments/resources/01-Staging-environment-workflow-example.txt)
and [checklist](../../modules/08/lessons/39-secrets-and-environments/resources/02-Credential-boundary-review.txt)
as **offline text inputs**. For each event below, predict public/trusted job
eligibility and then trace each guard and the scope of the credential references.
Do not use any of the workflow commands or links to run the exercise.

| Paper event input | Public job | Trusted staging job (YAML eligibility only) |
|---|---|---|
| `pull_request`, contributor branch | eligible, no staging values | not eligible |
| `workflow_dispatch`, non-main | not eligible | not eligible |
| `workflow_dispatch`, `refs/heads/main` | not eligible | eligible, subject to environment rules |
| `push`, main | no trigger | no trigger |

Solution review: checkout disables credential persistence; sensitive names
are scoped to the staging test step, not dependency steps; missing variable
checks print names only. Recordings are off in base **and** project settings.
If a draft enabled a project trace or moved the references to job scope, mark
it not ready and return to off/step scope; review reporters and attachments
separately. The file does not prove environment setup, branch protection,
reviews, account privileges or a successful authenticated check. None were tested.

## L40 and L42 — preserve the failure and read its evidence

```sh
node practice/ci-route/run.mjs confirmed confirmed-01
node practice/ci-route/run.mjs pending pending-01
node --test practice/ci-route/logic.test.mjs
```

Run separately: `pending` must exit **1**, not stop you inspecting the evidence.
[Checkout](src/checkout.html) posts to the synthetic local endpoint after you
click `Place order`. Predict how both tests behave when the response stays HTTP
200 but the JSON `status` is `pending`. The [solution](tests/checkout.spec.ts)
keeps the same assertion in both runs. Confirmed: **2 pass**. Pending: **1 pass,
1 fail**; page loads, API returns `{"status":"pending"}`, and the browser shows
`Order pending` instead of `Order confirmed`. The response alone is not the
user-visible acceptance condition. If a run stops before tests, record missing
evidence, not an application failure.

In `test-results/offline-ci/<label>/`, inspect `build.json`, `result.json`,
`reporting-results.json`, `summary.md`, `playwright-report/index.html`, and
failure trace/screenshot under `browser-results/`. First find the unexpected
test in JSON, then compare it with the [summary implementation](report.mjs)
and HTML. Local identity substitutes for Actions run/attempt data; the summary
handles nested suite titles and tallies expected/unexpected/flaky/skipped.
No usable JSON means summary unavailable; a test exit cannot be converted to a
success by producing a summary. If opening HTML needs its viewer, use the
cached CLI `show-report` with the local report folder, `--host 127.0.0.1 --port 0`,
and stop it afterward. Keep all evidence local.

Write a failure note: label/build SHA, local Chromium, test title, expected
confirmation, observed pending message, attached synthetic response, next
question (did the fixture run in pending mode?), and likely impact limited to
missing visible confirmation. There were no purchases or customer records.
The original L40/L42 workflows illustrate post-failure summaries or uploads;
this route verifies only local artifacts and native test status, never upload.

## L41 — apply the policy to paper cases

Read the [saved policy](../../modules/08/lessons/41-release-gates/resources/01-release-gate-policy.md).
Before reading [the case cards and assertions](logic.test.mjs), decide what to
record if a mandatory check never starts, retries recover, evidence is from
a different build, or only advisory evidence is missing. Then run the Node
checks above. Mandatory failure, flake, wrong build or missing evidence blocks;
advisory gaps require recorded risk/owner/date; scoped passing evidence can
support a hypothetical proceed decision. A declared hard stop blocks without
a routine exception. For an eligible exception, document exact build/target,
replacement evidence, containment, residual risk, approver and expiry; keep
the original finding and never call exception approval a pass. The model
[does not issue exceptions](policy.mjs). All cards are fictional; local checkout
results do not satisfy staging, authorization or payment gates. The ninth Node
case checks missing/malformed summaries and nested results, not a release gate.

## L43 — separate test failure from loss of artifact access

[Prepared CI-43 case](../../modules/08/lessons/43-challenge-and-review-ci-and-reporting/resources/01-ci-case.txt):
on exercise build B the guest checkout status expected `Order confirmed` and
recorded `Payment could not be completed`. Use the *intended* reporter line
`reporter: [['html', { open: 'never' }]],`. The [original workflow input](../../modules/08/lessons/43-challenge-and-review-ci-and-reporting/resources/02-github-workflows-playwright.yml)
searched `reports/playwright/`, while the reporter wrote `playwright-report/`.
Write the chronology and correction in a scratch note before reading the
[model failure report](../../modules/08/lessons/43-challenge-and-review-ci-and-reporting/resources/03-failure-report.md).
Do not dispatch or edit the saved workflow. Checkout failed first; the warning
explains missing artifact access, not the failed status. A narrower next check
is the checkout response at the failed checkpoint. No cause, charge, stored
order, or corrected hosted rerun was established. If `npm ci` stops first,
checkout is **not assessed**. The original repeat/upload acceptance is pending.

Repeat only the path check against the **separate local pending** case from L42:

```sh
node practice/ci-route/check-report-path.mjs pending-01 reports/playwright/
node practice/ci-route/check-report-path.mjs pending-01 playwright-report/
```

The first command exits **1** (no index); the second exits **0** (index found).
Neither command changes `result.json`, the assertion or the build. This is
local path/readback evidence, not an artifact upload. For a local recovery
check, run `confirmed` under a new label and compare the build SHA and mode.
Expect the same page digest and **2 pass** when clearing the pending fixture
switch. Retain both observations instead of repurposing the prepared case.
