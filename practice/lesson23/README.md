# L23: make the browser mock and compatibility check share one file

## Why this companion exists

The original download supplies a fixed-port reference service, a deliberately
missing-price mock, and a comparison. Saved narration explains that checking a
copied mock while the browser serves another file gives false reassurance. This
companion closes that setup/evidence gap: fixtures start a disposable local service
on an OS-assigned loopback port, close it after each test, and both tests use the
same selected JSON loader. The original lesson resource stays unchanged. No
production dependency, external service, credentials or cloud account is used.

This is an additional local example, not a claim that the narrated original used
this fixture or browser-consumer implementation. The reference service is synthetic
and fixed, not a verified inventory system. The browser check is intentionally
weak: it shows the selected mock's own state, so it can pass even with a stale
mock. Pair it with compatibility rather than confusing that green check with
real dependency agreement.

## Prerequisites and commands

Work from the repository root, using Node24 and the root lockfile's
Playwright1.64.1. Reuse approved local npm cache and Chromium build1248; no new
installation or service startup is necessary when those are present. For a fresh
local dependency directory with a populated cache only:

```sh
npm ci --offline --ignore-scripts --no-audit --no-fund
npm test -- --config=practice/lesson23/playwright.config.ts
```

A cache miss or absent Chromium is a setup failure: stop instead of reaching an
external server or replacing a pinned version. The independent config selects
only these three L23 tests; it does not rerun the finalized L26/L28 tests. Browser
requests allow only the fixture origin, and request tests address that same local
reference through baseURL. No manual listening terminal or fixed port4100 is needed.
Only synthetic `BOOK-42` data is read. Reports: `test-results/lesson23-results.json`
and failed traces under `test-results/lesson23/`. Preserve them before another run.

## Narrated exercise / observations to record

1. Read `reference.mjs`: reference response is available, quantity3, price12900
   cents, USD, plus unused `warehouseCode`. Read `mocks/inventory-book-42.json`:
   matching required fields; warehouseCode intentionally absent. Run the healthy
   command: expected **3 passed**, exit0. This proves focused compatibility rather
   than whole-document equality.
2. Select the original missing-price teaching defect without modifying the shared
   healthy file:

   ```sh
   L23_SCENARIO=missing-price npm test -- --config=practice/lesson23/playwright.config.ts
   ```

   Expected **1 failed, 2 passed**, exit1. The compatibility failure says
   `mock: price integer`; the browser can still report its own simulated outcome.
   Open `boundary-evidence` in the JSON result: it names the exact selected file
   with reference and mock payloads. A request error is not contract-drift evidence.
3. Select a well-shaped but wrong decision:

   ```sh
   L23_SCENARIO=wrong-state npm test -- --config=practice/lesson23/playwright.config.ts
   ```

   Expected **1 failed, 2 passed**, exit1, at `purchase state changed`. Quantity0
   and unavailable agree with each other but not the reference's available state.
   This explains why field-type checks alone miss a business mismatch.
4. Solution: choose `healthy` (default; clear L23_SCENARIO) and rerun the same
   config. Expected **3 passed**. If editing your own practice mock instead,
   restore price12900 and available/quantity3, keeping JSON valid. Do not weaken
   assertions or add warehouseCode merely to force whole-body equality.
5. Repeat only L23:

   ```sh
   npm test -- --config=practice/lesson23/playwright.config.ts --repeat-each=2
   ```

   Expected **6 passed**. Zero retries, one worker, 30-second per-test and
   90-second suite limits. This is a finite batch, not a persistent service.

For PowerShell set `$env:L23_SCENARIO='missing-price'` (then `'wrong-state'`), run
without the POSIX assignment prefix, then `Remove-Item Env:L23_SCENARIO` before
the repair run. The scenario selector rejects unknown values rather than silently
choosing a mock. No mocks are overwritten during tests.

## Independent challenge and solution criteria

Copy the healthy mock in your own disposable branch, change price to13000 while
keeping all fields well-shaped, and route the scenario selector to that file.
Predict whether shape or business comparison will reject it. Expected: shape
passes, `price shown changed` fails. Restore original selection after inspecting
the outcome. The checker's focused self-test also verifies this case, fractional
quantity, inconsistent zero quantity and zero price. Those intentional exceptions
are checked internally; the two scenario commands above still fail externally.

Record: command, selected filename, source commit, response status/content-type,
reference/mock fields, intended scenario, exact failed assertion, browser result,
solution and healthy rerun. Browser PASS + compatibility FAIL is the central
observation, not contradictory evidence. Do not infer all SKUs, quantities,
currencies, consumer errors, backend changes or authorization are covered. No
schema-generation, contract registry, real backend or new lesson download delivery
is claimed. Original standalone file still needs its separate manual setup unless
parent later delivers this companion.
