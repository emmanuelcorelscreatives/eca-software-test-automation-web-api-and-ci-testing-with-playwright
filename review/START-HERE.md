# Capstone: lessons 44–49, one defensible local review

This is a **local adaptation**, not an execution of the narrated retail project,
real checkout/payment service, release pipeline or customer environment. Keep
all files in place. Run from the repository/extraction root containing
`package-lock.json`. The complete bundle includes the earlier source routes and
historical downloads; do not paste historical snippets over this runnable tree.

## Actual prerequisites and setup

Use a disposable offline work copy, Node 24 and existing `node_modules` matching
the committed lockfile (Playwright **1.64.1**), with cached Chromium **build1248**.
Runtime, dependencies, browser and OS libraries are **not bundled**. Check:

```sh
node --version
node node_modules/@playwright/test/cli.js --version
```

If needed set `PLAYWRIGHT_BROWSERS_PATH` to your existing cache. If either tool
or Chromium is missing, stop and obtain an approved prepared workstation; this
route performs no installation. There is no separate server command, account,
secret or base-URL input. Tests start/close their own loopback port0 fixture;
requests outside that fixture's origin are blocked. Session cookies are synthetic
in-memory teaching identities; they are not real login/authentication.

Visual reference contract: Ubuntu24.04.5 x86_64, headless Chromium156.0.8078.4,
800×600 CSS viewport, DPR1, en-US/UTC/light, installed DejaVu Sans regular/bold.
[Regular font](../lab/reference-fonts/DejaVuSans.ttf),
[bold](../lab/reference-fonts/DejaVuSans-Bold.ttf) and
[license](../lab/reference-fonts/LICENSE.txt) remain unchanged. Resolve installed
fonts with `fc-match -f '%{file}\n' 'DejaVu Sans'` and the bold style; compare
SHA256 with the [reference environment notes](../lab/reference-fonts/README.md).
Extraction does not install fonts. Different platforms/font renderers may differ;
use the matching prepared environment, not a silent baseline replacement.

## Exact commands and expected observations

Each label below must be new: the runner refuses an existing evidence directory.
Generated material lives under `test-results/capstone/<label>/`; copy it intact
for permitted local reviewers. Commands are independent; intentional negatives
exit1, so do not chain them to subsequent runs with `&&`.

```sh
node review/run.mjs list list-01
node review/run.mjs primary primary-01
node review/run.mjs unavailable unavailable-01
node review/run.mjs stored-defect mismatch-01
node review/run.mjs visual-defect layout-01
node review/run.mjs access access-01
node review/run.mjs full full-01
node review/run.mjs repeat repeat-01
```

| Selection | Exact scope / expected result |
|---|---|
| list | Four tests under capstone-chromium; collection, not execution |
| primary | 1 pass: Tab to name, type unique synthetic input, Tab slot/Reserve, Enter; UI confirmed and same reference reads confirmed through local API |
| unavailable | 1 pass: intercept exactly one POST to this booking fixture with503; UI unavailable, no reference, Reserve enabled; remove mock, same input creates201 and reads confirmed |
| stored-defect | 1 fail: UI confirmed/create201, saved record pending; keep assertion and observation attachment |
| visual-defect | 1 fail: added72px form margin changes the initial panel against the reviewed reference |
| access | 1 pass: fresh verified Admin context sees200 and fresh verified Shopper context sees403 at the synthetic dashboard |
| full | 4 pass: all **capstone** checks, not all historical course suites |
| repeat | 3 pass: primary with one worker and three independently prepared apps/records; no automatic retries |

Tests and shared application code stay in their existing source routes; see
[the source/claim map](SOURCE-MAP.md). The capstone selects new integration tests
without replaying earlier evidence runs. `run.json` records the exact selection,
Node/tool versions, application source hashes and composite build digest; HEAD is
checkout context only, not a clean-tree proof. `results.json` records actual
start time, project, results and attachments; `exit.json` records terminal status.
When extracted without Git, HEAD is null; source fingerprints remain available.

Open `report/index.html` locally or, if a viewer is needed, use cached CLI:
`node node_modules/@playwright/test/cli.js show-report test-results/capstone/mismatch-01/report --host 127.0.0.1 --port 0`.
Stop the disposable viewer afterward. Retained failure traces/visual
expected/actual/diff PNGs are beneath `artifacts/`; positive booking observations
are attachments too. Access tests deliberately have traces, screenshots and
video **off**, so no session/state content is captured. Record role metadata and
status only. No real protected data or state file is requested.

## L44 — investigate without inventing an access defect (35 minutes)

Collect the four exact titles. Predict which check each controlled input can
invalidate, then run mismatch and layout separately. Record expected/actual,
source digest, owned reference, project and artifact in the original
[defect worksheet](../modules/09/lessons/44-seeded-defect-challenge/resources/01-defect-notes.md).
Compare UI confirmation with the *same* saved booking; compare reference,
actual and difference panel before assigning impact. The visual styling is a
capstone-only injection, not a change to the app or the old L28 baseline.
Restore by selecting `full` (no defect flag); do not update screenshots.

Access evidence is deliberately narrower: reuse the existing lifecycle fixture's
verified allow/deny contract, with no unsafe seed, wrong-role state replay,
mutation or exploit exercise. A passing Shopper403 is not evidence of refunds,
other-user modification protection, or production security. If narration calls
for three confirmed defect records, **do not manufacture an authorization defect**:
submit two controlled local findings and one scoped defensive-contract result
plus the explicit remaining gap. For broader access interpretation use the
supplied fictional L49 packet **as text only**.

## L45–47 — reason from scope, not test counts (45 minutes)

Read [coverage](COVERAGE.md), [maintenance](MAINTENANCE.md), and
[decision](DECISION.md) only after writing your own response:
1. Rank stored-state agreement, data isolation, dependency recovery, mobile,
   pricing, access and refund uncertainty. Name an assertion and run, or mark gap.
2. In the original L45 inventory, configured mobile is not executed mobile,
   hidden edit control is not a denied update, and parallel unique records are
   not repeated submission. Do not replace its hypothetical gaps with local
   passes from a different app.
3. Assign suite/app/report owner roles and backup contacts for *your* handover;
   do not invent an organization or claim a human has accepted ownership.
4. Classify EX-1…EX-5 in L47: contradiction, minor visual observation, flaky
   check, environment interruption, coverage gap. Under its supplied policy,
   HOLD build42 checkout; no charge/customer frequency conclusion. If EX-1 is
   fixed but access remains unverified, revise the reason rather than saying PASS.

## L48–49 — produce and challenge the final handover (55 minutes)

Use [eight numbered evidence entries](evidence/01-scope.md),
[recovery](RECOVERY.md) and [handover](HANDOVER.md). Save distinct primary,
unavailable, full and repeated run entries; fill the run-record fields with your
own terminal results, not this guide's expected counts. Repeat is not a hosted
pipeline nor a replacement for prior parallel evidence. Reconcile every
release-significant claim to build/source, actual run, role, assertion and
artifact; leave unavailable evidence unavailable.

For the five L49 **fictional** entries, write classification, exact observation,
uncertainty, decision effect and next owner before reading
[the solution](SOLUTIONS.md). Challenge the draft proceed recommendation;
retain the administrator200 observation but correct its claimed reviewer role.
Do not reenact it or share privileged state. Grade with25/25/25/15/10 and suggested
70/100; material misstatements, unsafe access and unsupported recovery claims
must be corrected regardless of score. No grade/certificate is granted here.
