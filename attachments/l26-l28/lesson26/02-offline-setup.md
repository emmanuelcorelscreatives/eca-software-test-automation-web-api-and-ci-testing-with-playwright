# L26 attachment 2 — exact offline setup and commands (also used by L28)

Obtain [quality-labs.zip](../quality-labs.zip) and [SHA256SUMS](../SHA256SUMS), extract
into an empty private directory and `cd quality-labs`. Run only this disposable
project with synthetic data. No external product, credentials, cloud or public
website is needed. The fixture allocates a fresh loopback port with listen(0),
empty store and finally-close per test; browser requests are limited to that origin.

Prerequisites: Node24; npm; cached lockfile packages for Playwright1.64.1 and its
pinned dependencies; cached headless Chromium156.0.8078.4/build1248 and its OS
libraries. The source ZIP does not include those binaries or caches. Point npm
and Playwright to your approved local caches when they are not the defaults:

```sh
node --version
npm --version
# Optional: export npm_config_cache=/your/approved/npm-cache
# Optional: export PLAYWRIGHT_BROWSERS_PATH=/your/approved/browser-cache
npm ci --offline --ignore-scripts --no-audit --no-fund
npm test -- lab/tests/accessibility.spec.ts --workers=1
```

The optional absolute paths above are learner-local cache settings, not target
addresses. All project files are relative Git/bundle paths. Stop on a cache miss
or missing browser; do not fetch a different browser, call an external service,
install an unpinned axe wrapper, or modify a shared host. `lab/vendor/axe.min.js`
is the cached unmodified axe4.13.0 engine (SHA-256 in its README); its two license
files must travel with it. No npm axe dependency is needed.

The same project includes the L28 assets:
`lab/app/quality/todo.html`, `lab/tests/visual.spec.ts`,
`lab/tests/visual.spec.ts-snapshots/completed-item-chromium-linux.png`, and
`lab/reference-fonts/{DejaVuSans.ttf,DejaVuSans-Bold.ttf,LICENSE.txt,README.md}`.
No global font install occurs; see the font README and the L28 renderer contract.

POSIX negative flags apply to one command only. In PowerShell use:

```powershell
$env:LAB_QUALITY_SCENARIO='missing-label'
npm test -- lab/tests/accessibility.spec.ts --workers=1
Remove-Item Env:LAB_QUALITY_SCENARIO
npm test -- lab/tests/accessibility.spec.ts --workers=1
```

For L28 substitute `missing-strike` and `lab/tests/visual.spec.ts`. Clear an old
`LAB_BOOKING_MODE` flag before healthy runs too. Expected negative exit is nonzero;
do not hide it with retries or expected-failure annotations.

Outputs: `playwright-report/index.html`, `test-results/junit.xml`, and JSON/failed
trace or screenshot attachments in `test-results/artifacts/`. Preserve important
runs before the next test overwrites them. Read the JSON and JUnit files directly, and open the HTML report locally if your
viewer supports it. No report server is needed for these exercises.
The tests run headless native Chromium on Linux, not Firefox/WebKit/Windows;
Desktop Chrome's Windows-like UA string is emulation metadata, not Windows proof.
