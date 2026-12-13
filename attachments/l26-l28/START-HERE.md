# L26/L28 reviewed local attachment successors

These five successor handouts accompany **quality-labs.zip**, a self-contained
source bundle beside this file. If you only have individual handouts, obtain the
bundle before attempting commands; the handouts alone are not an installed test
project. No Git checkout or live website is required. Extract the ZIP into a new
private practice directory and work inside `quality-labs/` (the package root).
All handout source paths are relative to that root unless stated otherwise.

- L26: [test/scenario](lesson26/01-accessibility-test.md),
  [setup/commands](lesson26/02-offline-setup.md), [finding record](lesson26/03-finding-record.md).
- L28: [test/scenario](lesson28/01-visual-baseline-test.md),
  [review/solution](lesson28/02-baseline-review.md).
- [Source bundle](quality-labs.zip); [integrity list](SHA256SUMS).

Node24, cached pinned npm packages and cached Chromium build1248 are prerequisites;
not included: Node/npm binaries, node_modules, npm cache, browser binary or Linux
OS libraries. The ZIP **does** contain package.json/lockfile, Playwright config,
all lab app/tests, vendored axe4.13.0 + licenses, font files + license, reviewed
baseline and guides. No wrapper installation, hosted TodoMVC or network script
is needed. If offline prerequisites are unavailable, stop rather than running
an unapproved online install. The exact reference renderer is documented; other
platforms must not pretend to have the reviewed Linux baseline.

`SHA256SUMS` records every ZIP member and all five handouts as well as the ZIP;
member entries start `quality-labs/`. Validate the ZIP and handouts before extract,
then validate members from the extraction parent. On Linux, for example:

```sh
sed '/  quality-labs\//d' SHA256SUMS | sha256sum -c --ignore-missing -
unzip quality-labs.zip
grep '  quality-labs/' SHA256SUMS | sha256sum -c -
```

The first command checks entries you actually received; require a pass for the ZIP
and each handout you intend to use. Do not treat a missing file as verified.
Python3 can build/check this
package offline using `build_quality_attachments.py` in the repository; it is not
necessary for running Playwright. This is a local reviewed successor, not proof
that any hosted/download binding changed. Parent alone handles future delivery.
