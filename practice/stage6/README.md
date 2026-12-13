# L32–L37: one offline parallel/retry diagnosis route

This is a source-faithful **local companion**, not a merged replacement of the
historical downloads. It supplies the missing dedicated setup, selects intentional
failures separately, and connects the repaired L36 booking to L37's exact challenge.
Original scripts/scenes/resources stay unchanged. No real account, payment,
cloud, hosted CI, external endpoint, or exploit is part of the exercise.

## Setup once; run only selected lessons

From the repository root (or the root of the separate complete Stage6 ZIP), use
Node24, the matching **already installed** root package-lock dependencies
(Playwright1.64.1) and cached Chromium156.0.8078.4/build1248. The source bundle does
not include Node, node_modules, npm cache, browser binaries, or OS libraries.
There is no install/download command in this route. If prerequisites are absent,
stop and obtain an approved offline runtime; don't silently fetch a browser or
point at a real service. Set `PLAYWRIGHT_BROWSERS_PATH` to your approved local
browser cache if it isn't the default.

All commands below start with:
`node_modules/.bin/playwright test --config=practice/stage6/playwright.config.ts`.
On Windows/PowerShell invoke `node_modules/.bin/playwright.cmd` instead. Use
`STAGE6_RUN` to give every command a distinct short lowercase/digit/hyphen label;
JSON, HTML and artifacts are then separate:
`test-results/stage6-LABEL.json`, `playwright-report/stage6-LABEL/index.html`,
`test-results/stage6/LABEL/`. Do not reuse labels before preserving old evidence.
PowerShell: `$env:STAGE6_RUN='label'`, then run the command without the POSIX prefix.
Remove scenario variables with `Remove-Item Env:STAGE6_REFERENCE` or
`Remove-Item Env:STAGE6_DIAGNOSIS` when done. POSIX flags below are command-local.

Default retries0, max2 workers, fullyParallel true, 30s/test, 150s/run. Intentional
retry lesson alone passes `--retries=1`; don't change global quality policy.
The `chromium` project starts **one shared in-memory booking server per command**
on an OS-assigned 127.0.0.1 port, not one server per worker. Workers must share a
backend for the ownership investigation to mean anything. Browser routing allows
only its exact origin; service workers blocked. Cleanup closes server and removes
only the command's mkdtemp record directory under ignored `test-results/`.
No manual fixed-port server is needed. Selecting no project runs the deliberate
failures too; never mistake that diagnostic aggregate for a normal quality suite.

## L32 — ownership before concurrency

`tests/ownership.spec.ts` recovers the three saved journey names, UUID IDs,
exclusive `wx` write, owner equality and per-record cleanup. It repairs an edge
case in the original fixture: exclusive write is **before** try/finally, so a
failed create cannot remove a pre-existing unowned file. The directory is now
run-owned, not the original global temp directory. No random collision is forced.

```sh
STAGE6_RUN=own-one node_modules/.bin/playwright test --config=practice/stage6/playwright.config.ts --project=ownership --workers=1
STAGE6_RUN=own-two node_modules/.bin/playwright test --config=practice/stage6/playwright.config.ts --project=ownership --workers=2
```

Expected **3 passed** each. Read unique booking IDs and worker indices, not an
assumed order. Worker number is not data ownership. In two terminals at once:

```sh
STAGE6_RUN=shard-a node_modules/.bin/playwright test --config=practice/stage6/playwright.config.ts --project=ownership --shard=1/2
STAGE6_RUN=shard-b node_modules/.bin/playwright test --config=practice/stage6/playwright.config.ts --project=ownership --shard=2/2
```

Together expect guest/member/gift exactly once, normally 2+1. Each command here
has its own mkdtemp directory, so this does **not** demonstrate both shards sharing
the same directory as in narration; UUID ownership remains the same design, and
shared-backend competition is demonstrated in L36. Unique output labels prevent
shards clobbering reports. Check union and no duplicates, not just total count.

Exercise: identify create→verify→cleanup identifier continuity. Solution criteria:
no fixed name/worker-only ID, exclusive create, removal only after successful
create, no fixture deletion of siblings. Do not replace assertions with pass logs.

## L33 — actual attempt patterns, not a real flaky product

`tests/retry.spec.ts` is the original three controlled assertions. No browser is
needed. Run them separately from actual business tests:

```sh
STAGE6_RUN=retry-zero node_modules/.bin/playwright test --config=practice/stage6/playwright.config.ts --project=retry-control --workers=1 --retries=0
STAGE6_RUN=retry-one node_modules/.bin/playwright test --config=practice/stage6/playwright.config.ts --project=retry-control --workers=1 --retries=1
```

Both commands deliberately exit1. With zero retries: one passed/two failed. With
one retry: one passed/one flaky/one failed, with attempts [pass], [fail,pass],
[fail,fail]. The simulated test explicitly expects retry index1; it is not an
application defect or a repair. Record each test, retry budget, attempts and
classification in [the worksheet](evidence-record.md). Don't hide initial failure
or increase retries until green. No global retry setting is edited, unlike the
narrated demonstration; the command override is isolated to this exercise.

## L34 — evidence around a deliberate mismatch

`tests/artifacts.spec.ts` recovers original local page, allowlisted console error,
steps, catch/attach/rethrow, expected Order confirmed vs actual Payment unavailable.

```sh
STAGE6_RUN=artifact node_modules/.bin/playwright test --config=practice/stage6/playwright.config.ts --project=chromium artifacts.spec.ts --workers=1
```

Expected **one failed**, exit1. Config preserves failed trace and screenshot,
HTML open never, video off. `browser-errors` contains Payment request failed,
**not evidence that a payment network request occurred**: this page sends none.
Read named Submit the order / Check the confirmation steps, inspect failed PNG
and trace action snapshots, match expected/actual to the original source. The
allowlist does not redact the rest of the trace. Use synthetic data, review before
sharing, keep artifacts outside Git. No generated video is created. For a local
offline trace viewer, use installed Playwright with its existing trace file only;
no hosted trace viewer or report exposure is required. Source unchanged in this
teaching negative; a real product would need its own cause investigation.

Exercise: explain why changing console text or the assertion is not evidence of
a fixed product. Hand in failed step, prior action, observed status and attachment
paths without inventing a backend outage. Trace presence is not manual review.

## L35 — falsifiable application diagnosis and a narrow repair

`tests/diagnosis.spec.ts` preserves three available seats and the handler that
assigns Pending despite the written immediate Confirmed rule. It makes no API call.

```sh
STAGE6_RUN=diagnose node_modules/.bin/playwright test --config=practice/stage6/playwright.config.ts --project=chromium diagnosis.spec.ts --workers=1 --repeat-each=2
STAGE6_RUN=diagnose-fixed STAGE6_DIAGNOSIS=repaired node_modules/.bin/playwright test --config=practice/stage6/playwright.config.ts --project=chromium diagnosis.spec.ts --workers=1
```

Expected **two failed** then **one passed**. Only the synthetic handler's assigned
status is switched for the validating repair; the assertion and preconditions
stay intact. The repaired flag is an additive local experiment, not an observed
manual UI reproduction from narration. No independent manual click outside the
test is claimed. Application/test/environment are possible owners; here source
and observed click/status support sample-application classification. A browser
launch failure would instead be a blocker before behavior, not confirmation of
that hypothesis. Use worksheet alternative explanations and next experiment.

## L36 — shared backend collision, same strict checks after repair

`tests/booking.spec.ts` recovers 201 create, Confirmed/Pending headings and
created-flag guarded deletion. It also checks returned identity, visible reference,
and post-cleanup404. Both spec cases are now one fullyParallel file, not two files.
One run-global server shares its map across workers; per-test servers would conceal
the collision. No real auth or booking data is involved.

First run each case alone with `STAGE6_REFERENCE=fixed`, selecting either
`-g 'reserves an available slot'` or `-g 'pending booking appears'`, workers1.
Expected **one passed** each. Then select both cases:

```sh
STAGE6_RUN=collision STAGE6_REFERENCE=collision node_modules/.bin/playwright test --config=practice/stage6/playwright.config.ts --project=chromium booking.spec.ts --workers=2
STAGE6_RUN=repaired node_modules/.bin/playwright test --config=practice/stage6/playwright.config.ts --project=chromium booking.spec.ts --workers=2
```

Collision expected **one failed/one passed**, exit1: duplicate create gets409, not
201. This companion adds an explicit teaching gate: first owner waits until the
other duplicate reaches the shared record before displaying/removing it. The
loser does not delete a record it did not create. Gate bounded12s; if the second
worker cannot arrive,408 means overlap wasn't established—do not call it a409
collision. Original ungated `fixed` mode remains selectable, but timing can let
both pass; we do not loop until a desired failure appears. Do not run collision
mode as a singleton/repeated cohort or with retries: it is the two-case exercise.

Default unique UUID repair expected **two passed**, exit0. No sleeps, higher
retry budget, weakened201 or weaker headings. Trace/create-response attachment
pins the failing boundary; the reference travels to API, page, and exact cleanup.
A sampled synthetic conflict isn't a security or load test. Original optional
retrying collision comparison was not required or executed here; L33 teaches the
retry classifications without implying a real race always becomes flaky.

## L37 — challenge the exact repaired booking, not a generic success page

Selection first (must list exactly one chromium case):

```sh
node_modules/.bin/playwright test --config=practice/stage6/playwright.config.ts --project=chromium booking.spec.ts -g 'reserves an available slot' --list
```

Clear STAGE6_REFERENCE/DIAGNOSIS. Using **same command and source**, run the selected
booking with three distinct STAGE6_RUN labels and arguments:

| Label | Extra arguments | Expected |
| --- | --- | --- |
| isolation | `--workers=1 --repeat-each=10 --retries=0` | 10 first-attempt passes |
| parallel-a | `--workers=4 --repeat-each=10 --retries=0` | 10 first-attempt passes |
| parallel-b | `--workers=4 --repeat-each=10 --retries=0` | 10 first-attempt passes |

Full prefix is the selection command above **without --list**. fullyParallel is
already true. `attempt-window` JSON records worker, retry0, reference, start/end
and create ownership per test; compare windows to establish actual overlap, not
merely a request for four workers. Preserve command outputs and separate JSON
reports. Bash piping to tee needs `set -o pipefail`; simpler file redirection can
preserve the Playwright exit code. No run is allowed to skip a failed attempt or
relax confirmed-reference association. Four workers are processes, not dedicated
cores; record actual capacity failures rather than silently reducing concurrency.

The three sets are a finite challenge, not a future guarantee. Thirty passes alone
do not prove all test suites, users, databases or browsers. Each run here starts
its own fresh map; it does not test persisted state across application restarts.

## Handoff and limits

Fill [evidence-record.md](evidence-record.md) from actual results. Preserve failed
attempts even after repair. This Linux headless Chromium/Node exercise does not
prove Windows, WebKit, Firefox, production scalability, real booking availability,
manual Trace Viewer review or hosted CI. L32/L33 use runner/Node only; identify
that separately from real browser checks L34–L37.

For download-only study, use one complete Stage6 source ZIP with its exact
manifest—not individual flattened scripts. Keep PNG/ZIP/font/executable semantics
in the course's existing L20–L28 packages intact. ROOT's current local snapshot
gate accepts text/XLSX only; separate reviewed binary delivery is needed later.
That publisher capability limitation is **not a learner-source defect** and is
not a reason to remove screenshots, flatten archives, or turn code into prose.
