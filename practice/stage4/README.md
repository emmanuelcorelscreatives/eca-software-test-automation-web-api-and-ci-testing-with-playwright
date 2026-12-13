# Stage 4 single offline route — lessons 20–25

Start here for the connected local **interception → failures → fixed time →
contract → sampled recovery → stale mock review** cluster. Work from the extracted
project/repository root, never from an original lesson's standalone server folder.
This route is separate from the frozen L26/L28 shared archive; do not merge or
rebuild that archive. Historical lesson downloads remain independent examples.

## Cached setup and one configuration

Use existing Node24, installed root lockfile dependencies (Playwright1.64.1) and
cached Chromium156.0.8078.4/build1248. No installation command is part of this
route. If tools/browsers are missing, stop and obtain an approved offline runtime;
do not fetch from a registry, use a remote page, or alter services. Set your local
`PLAYWRIGHT_BROWSERS_PATH` only if the cache is not at the default location.

```sh
npm test -- --config=practice/stage4/playwright.config.ts
```

Expected healthy result: **11 passed** (eight Stage4 tests plus three existing L23
tests). This config discovers no L26/L28 tests. One worker, zero retries, 30-second
tests, 120-second suite limit. Servers use `127.0.0.1:0`, empty fixture state,
finally-close and exact-origin browser routing. Only synthetic data is processed.
No real payments, backend accounts, credentials, public fruit site or external
inventory request occurs. JSON results and failure traces are under `test-results/`.
Preserve each run before another replaces those files.

## Follow the source and observe the boundary

| Lesson | Local inputs / files | Expected observation and important distinction |
| --- | --- | --- |
| 20 | `/fruits`, fixed Strawberry21 response | Document status200 from local server, one intercepted fruit request, one Strawberry row. Saved narration's public demo is **not** used or verified. |
| 21 | `/stock`, gated success, malformed `available:'yes'`, aborted request | Gate holds until progress is asserted; release yields In stock. Malformed/abort yield alert and empty status; removing route lets real local retry clear error. Unlike original timed one-second delay, test controls release explicitly. Abort is not HTTP503. No external example domain is requested. |
| 22 | `tests/clock.spec.ts`, self-contained page | Browser Date at 2027-06-15 11:59Z is open; exactly12:00Z and12:01Z are closed. Original before/after scenario retained with exact equality boundary added. `setFixedTime` does not freeze timers or backend time; no host clock change. |
| 23 | `practice/lesson23/` shared file loader and BOOK-42 | Compatible fields/decision/price pass despite extra warehouseCode. See its README for independent missing-price and wrong-state negatives. Original port4100/manual lifecycle is replaced here by the existing disposable fixture. |
| 24 | `/payment`, direct unavailable-method sample, first browser click, retry | Real local sample503 is asserted/attached; first click replays it once and reaches no backend. Retry falls through, returns confirmed order, disables Paid; backend call count proves retry was not also stubbed. Original server HTML retained, but no fixed port4173. |
| 25 | `/review`, same selected unavailable/available mock pair | Run the three controlled stages below. Shape, browser behavior and real reference agreement are distinct claims; correcting only the mock exposes stale consumer logic. No fixed port4179. |

The miniature stock page and payment/review pages are adapted from the preserved
original resource strings. `pages/review-starter.html` retains the old boolean
consumer; `review-fixed.html` applies the exact documented availability-string
branch correction. The fruit page is a minimal local replacement, not a clone of
the hosted demo. The route is a source companion, not a claim that every saved
narration step or external integration ran unchanged.

## L25 three-step investigation (no files overwritten)

Choose only the review file for the deliberate negative stages:

```sh
STAGE4_REVIEW=starter npm test -- --config=practice/stage4/playwright.config.ts --project=stage4 review.spec.ts
STAGE4_REVIEW=mock-fixed npm test -- --config=practice/stage4/playwright.config.ts --project=stage4 review.spec.ts
npm test -- --config=practice/stage4/playwright.config.ts --project=stage4 review.spec.ts
```

1. **Starter:** one failed/one passed, exit1. Old boolean mock drives old consumer
   recovery correctly, but cannot equal the real availability-string responses.
2. **Mock fixed only:** one passed/one failed, exit1. Pair now matches reference,
   but the old consumer misreads unavailable as Ready to reserve. Keep recovery
   assertion intact: that failure exposes an application defect, not a bad test.
3. **Both fixed (default):** two passed, exit0. String-aware application logic and
   current mock now agree. Never suppress the unavailable-state assertion or
   blindly update a whole snapshot to make the challenge pass.

PowerShell: set `$env:STAGE4_REVIEW='starter'` or `'mock-fixed'`, run the command
without the POSIX prefix, then `Remove-Item Env:STAGE4_REVIEW` for healthy runs.
Clear `L23_SCENARIO` before whole-cluster healthy runs too. Unknown scenario names
stop with an error. Tests do not edit source or persistent data.

## Practice, solution criteria and evidence

- L20: explain why a successful document and exactly one intercepted dependency
  are stronger than stubbing every request. Do not broaden routing to hide errors.
- L21: retain loading, alert, cleared status and real retry assertions. A generic
  final screenshot would miss overlapping progress/error or failed cleanup.
- L22: predict the exact cutoff outcome before running; `<` means equality is
  closed. Browser clock control does not prove server-side cutoff correctness.
- L23: perform its missing-price and well-shaped wrong-state exercises separately.
  Matching field types alone cannot establish same purchase decision/price.
- L24: if retry is also mocked unavailable, recovery must not be reported PASS.
  Preserve sampled JSON, failed UI and actual200 retry; call counter is local
  instrumentation, not a receipt from a payment provider.
- L25: hand in all three stage outcomes, the selected mock schema, the unchanged
  recovery assertion and application correction. Two final green tests without
  the intermediate evidence do not demonstrate why the fix was needed.

Record commit, actual OS/Node/browser, command/flags, expected vs actual exit,
request status/payload or rendered status, attachment/trace path and any limitation.
Healthy repetition: append `--repeat-each=2` to the whole-cluster command; expected
**22 passed**. A test count is not release readiness or listening/narration proof.
No axe/screenshots, role/auth checks, real inventory freshness, production payment,
backend time, other browsers or hosted CI coverage is claimed here.

## Download-only use

A separate private Stage4 bundle candidate preserves this complete route and its
relative files in one archive, with an exact file manifest; parent alone may
review/deliver it. It contains source/lock/config, not runtime binaries or caches.
After extraction, use the root `START-HERE.md` to locate this guide. Do not flatten
individual files, and do not use the historical downloads' conflicting configs or
server commands on top of this route. Existing L26/L28 delivery bytes are frozen
and are neither included nor replaced by this new cluster.
