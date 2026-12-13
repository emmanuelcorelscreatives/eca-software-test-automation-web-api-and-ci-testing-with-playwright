# L8–L13: fixtures, synthetic role state and owned data lifecycle

This route fills the missing local application contract between the six original
lessons. Historical resources are preserved separate examples; do not paste their
competing configs/server ports over this project. Read this guide from the root
of the repository or complete Stage2 ZIP. Exact source/fixture paths are under
`practice/stage2/`. The original delivery fixture and cleanup registry are reused;
role-aware lifecycle keeps the same exact-reference acceptance condition.

## Prerequisites and bounded entry

Node24, existing installed root package-lock dependencies (Playwright1.64.1) and
cached Chromium156.0.8078.4/build1248. No install, secret input, external application
address or browser download is part of this exercise. If prerequisites are absent,
stop for an approved offline runtime. A ZIP contains source, not node_modules,
browser/runtime binaries or cache. Use your approved `PLAYWRIGHT_BROWSERS_PATH`
if the browser isn't in its default cache.

```sh
STAGE2_RUN=cluster node_modules/.bin/playwright test --config=practice/stage2/playwright.config.ts
```

Expected **13 passed**, exit0. One worker, no retries, 30s/test and120s suite.
Fresh per-test loopback app listens on OS-assigned127.0.0.1 port, closes in finally
and checks remaining record count0 at teardown. Each fixture explicitly owns
setup→use→cleanup. Browser requests only reach that exact origin; traces,
screenshots and video are OFF throughout, including role-state setup. Separate
run labels preserve `test-results/stage2-LABEL.json`. Use only synthetic data.
On PowerShell set `$env:STAGE2_RUN='cluster'` and invoke
`node_modules/.bin/playwright.cmd` instead of the POSIX assignment prefix.

## Important L9 adaptation: this is not a sign-in implementation

Saved narration uses approved Email/Password sign-in to a local storefront,
role setup projects and separately ignored persisted state. The supplied example
cannot run without that application and those authorized accounts. This companion
**does not implement or test passwords, real authentication, secret handling, MFA,
session expiry or security hardening**. No real credential or authentication target
is requested. A private in-process fixture supplies disposable teaching sessions for Admin,
Shopper, member and agent. No HTTP login or role-issuance endpoint exists. It must never be deployed or copied
into a real product; it is not an authentication design or bypass technique.

`tests/fixtures.ts:session` checks the account role, reads actual Playwright
storageState **in memory**, opens a new context from that state and closes the
setup context. State is never printed, written to disk or attached to reports.
The app's cookie maps to its server-side synthetic role. Admin gets local200 and
Admin dashboard; Shopper gets403/Access denied on direct `/admin`; a fresh context
gets401 at `/account`. These are defensive contract checks, not a claim of real
account authorization coverage. Do not substitute real sign-in data or endpoints.
No stored-state disk permissions/Git ignore exercise was executed here; the
historical instructions remain relevant only to separately authorized real setups.

## Walk the six lessons

### L8 — adequate original recipe reused

`tests/delivery-fixture.ts` recovers the original Standard/Express markup and
`await use(page)` fixture, now importing the local restricted base test.
`tests/delivery.spec.ts` retains original actions/assertions. No global mutable
page is used. Expected2passes. Run each alone:

```sh
STAGE2_RUN=standard node_modules/.bin/playwright test --config=practice/stage2/playwright.config.ts delivery.spec.ts -g 'standard is the initial selection'
STAGE2_RUN=express node_modules/.bin/playwright test --config=practice/stage2/playwright.config.ts delivery.spec.ts -g 'express can be selected'
```

Expected1pass each. Exercise: explain why recipe reuse doesn't mean reusing the
first test's selected radio. Solution: each request uses that test's own page,
Standard checked by setup; action/assertion stay in consumer tests.

### L9 — role state without credentials

`roles.spec.ts` checks both new contexts' role indicator and server destination
status, not just a hidden menu. Expected2passes total (Admin/Shopper pair and empty
context). Exercise: identify the boundary of the conclusion: local synthetic
session reuse and role-specific UI/status only. Solution: neither a200 click nor a
state file's existence establishes who signed in; role must be checked before
state capture and after reuse. Refresh a disposable setup by rerunning, never by
copying another role's state. No real expiration/revocation experiment is claimed.

### L10 — valid unique data and server-issued identity

`data.spec.ts` creates `pw-booking-<UUID>` with Ada Example, standard room,2nights,
checks201 plus exact reference/usable ID and navigates by returned ID, not a guessed
or shared record. Invalid0nights is rejected400; duplicate reference409 preserves
the first record. This companion adds exact-ID204 cleanup and absence404, unlike
the original memory-only sample with no delete endpoint. Expected2passes.

Repeat the positive only with `data.spec.ts -g 'opens returned reservation'
--workers=2 --repeat-each=4`: expected4passes, not eight; repeat-each is per selected
test. Each per-test app is isolated, so this proves fixture independence but not
shared-backend concurrency. The earlier Stage6 cluster separately handles that.
Exercise: change nights in your own copy to15; predict setup400, not a browser
missing-heading defect. Solution: restore supported1–14 range; keep ID/reference
checks and teardown intact. Do not switch to a pre-existing booking to hide setup.

### L11 — original safe cleanup registry, actual missing endpoints supplied

`cleanup-registry.ts` is extracted verbatim from its original executable body.
It registers captured IDs, compares live owner+fullrunId, reverses order, checks
absence, collects failures and attaches JSON before throwing. `cleanup.spec.ts`
provides four safe checks against the synthetic exact endpoints:

1. Create parent then note; teardown deletes note then parent, verifies404, and a
   second cleanup recognizes already absent. Deleting parent first would409.
2. Reject note setup with an invalid synthetic marker400; registered parent still
   removed in finally. No broad deletion or search by partial marker.
3. A registry with mismatched run marker refuses that record, continues cleaning
   its own, attaches `cleanup-failures` and throws. Test expects that refusal and
   verifies protected record still exists, then its correct local owner removes it.
4. A local request adapter returns503 for one delete; registry cleans the other
   record and reports unresolved exact ID. Finally, unmodified real local adapter
   performs safe recovery. No real service failure or external injection occurs.

Expected4passes: negative **refusals are asserted**, not ignored or relabeled
successful cleanup. Reports contain synthetic record IDs/markers and deliberate
cleanup-failure attachments; keep them private anyway. Empty final record count
is independently required by app fixture. Role markers on these test-support
endpoints are not credentials and are not a real authorization system.

Original `reset-test-run.mjs` requires a separate approved API/token and is **not
run or wired to this app**. No generic reset command is supplied here: stopping
this disposable app discards memory, while the tests exercise exact-ID normal
and failure recovery. In a real system use its separately reviewed recovery
contract, dry-run with exact complete run IDs, authorized apply and postchecks;
do not treat this local factory as that production mechanism.

Exercise: predict which exact record remains during each refusal, inspect the
failure attachment, then prove final absence. Solution must show both safe progress
and visible unresolved error, not a collection-wide delete or swallowed exception.

### L12 — same-role page and request own their booking

`fixtures.ts` implements named memberBooking and agentBooking with a fresh
role-specific context/state, `e2e-<role>-<UUID>` reference, POST201/id capture,
exact-reference browser assertion, owned DELETE204/GET404, finally-close.
`lifecycle.spec.ts` checks both cases and a two-context negative visibility check:
member never sees the agent's reference, agent never sees member's.
Expected3passes. No localstorage-to-request-header assumption is made: actual
cookie-based context.request shares only that context's synthetic session.
This is analogous to saved role state but doesn't persist credentials or files.

Controlled teardown negative:

```sh
STAGE2_RUN=body-negative STAGE2_FAIL_BODY=1 node_modules/.bin/playwright test --config=practice/stage2/playwright.config.ts lifecycle.spec.ts -g 'member sees own booking$'
```

Expected1failed, exit1, exact intentional journey error; owned deletion/absence
still execute and app teardown verifies0remaining. Clear the flag and rerun same
selection: expected1pass. Do not remove the fixture finally to manufacture a pass.
This tests ordinary thrown failures, not forced process termination guarantees.

### L13 — isolated tests and two actual declaration orders

```sh
STAGE2_RUN=member node_modules/.bin/playwright test --config=practice/stage2/playwright.config.ts lifecycle.spec.ts -g 'member sees own booking$'
STAGE2_RUN=agent node_modules/.bin/playwright test --config=practice/stage2/playwright.config.ts lifecycle.spec.ts -g 'agent sees own booking$'
STAGE2_RUN=pair node_modules/.bin/playwright test --config=practice/stage2/playwright.config.ts lifecycle.spec.ts -g '(member sees own booking|agent sees own booking)$'
STAGE2_RUN=reverse STAGE2_ORDER=reverse node_modules/.bin/playwright test --config=practice/stage2/playwright.config.ts lifecycle.spec.ts -g '(member sees own booking|agent sees own booking)$'
```

Expected1,1,2,2passes. `mode:default` keeps declarations ordered; the reverse flag
changes their declaration sequence without mutating source/assertions. Actual
output must show agent then member for reverse; merely renaming a log isn't proof.
Saved lesson13 uses buyer/assigned-agent titles; this companion honestly follows
lesson12 member/agent **own** bookings, not an implemented assignment workflow.
Role ownership/record condition is preserved, not claims about real delegation.

Independent milestone: record selected test title, role, fixture, source revision,
expected vs observed count/order/first failing operation and exact reference
assertion. Keep observed fields blank until run. If one case needs another to
prepare state, repair its fixture, not test ordering/delay/privileged role. Submit
both singles and both orders plus ordinary-failure cleanup evidence. Scope your
conclusion to this browser/app state; other users, real auth and durable DB
lifecycle remain unverified. Same-runtime synthetic passes are not course readiness.

## Evidence and download boundary

Use [evidence-record.md](evidence-record.md). New labeled JSON preserves previous
clusters' evidence. Runtime sessions/state are never archived. The separate full
Stage2 source candidate includes relative source/config/lock and root entry guide,
not cached tooling. ROOT alone reviews and delivers later; this repo edit does
not change Studio downloads. Preserve original112files and prior Stage4/Stage6,
L26/L28 ZIP/PNG/fonts unchanged. A binary ZIP delivery limitation in ROOT's current
text/XLSX snapshot gate is not a student defect; don't flatten or remove source.
