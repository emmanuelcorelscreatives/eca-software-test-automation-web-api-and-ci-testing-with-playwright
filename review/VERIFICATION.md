# Actual author verification — new capstone selections only

Tested executable source commit: `2cfd183` (final edits after this record change
only this note). Node24.22.3 / Playwright1.64.1 / cached headless Chromium
156.0.8078.4 build1248 / Ubuntu24.04.5 x86_64. One worker, zero retries,
15s/test,85s/suite,100s child-process bound. No earlier course suite was replayed.

Actual new local selections, 2026-12-12 UTC:

|Label|Selection|Observed terminal result|
|---|---|---|
|ref-01|initial reference selection|No tests found, exit1: grep incorrectly anchored before project/file prefix; collection error, not app failure|
|ref-02|corrected visual-reference|1pass, new736×205 initial-panel PNG generated and personally inspected|
|list-01|list|four collected test titles; no browser execution|
|primary-01|primary|1pass, UI confirmed and correlated saved confirmed|
|unavailable-01|unavailable|1pass,503 feedback then unmocked201 and correlated saved confirmation|
|mismatch-01|stored-defect|1 intentional failure: UI confirmed, saved pending|
|mismatch-repeat|stored-defect|1 intentional failure, independently prepared reference, same mismatch|
|layout-01|visual-defect|1 intentional failure:736×205 expected versus736×261 actual,3819different pixels|
|access-01|access|1pass, verified Admin200 and Shopper403; no state/recording artifacts|
|restored-primary|primary|1pass after clearing injection, without changing assertion|
|full-01|full|4pass: newest complete capstone suite, not all historical course tests|
|repeat-01|repeat|3pass, independent UUID guest names/reference IDs, one worker, no retries|

Reports/JSON/raw failure artifacts remain separately under
`test-results/capstone/<label>/`. Parent retains private native copies and exact
execution receipt; generated reports are not source-archive learner results.
The initial selector was corrected to the exact unanchored title fragment;
no missing-browser or fake environment failure was induced. No existing report
was overwritten; attempts use new labels, including the correction.

Readback verified expected/unexpected/flaky/skipped counts, terminal exits,
one attempt per execution, distinct mismatched/repeated reference IDs, native
Chromium attachments, same application build digest, whole saved objects,
trace ZIP integrity, report indexes, and absence of access recordings. Baseline
hash stayed unchanged during all negatives and restoration. Screenshot tolerance
is zero differing pixels *after* Playwright's default color threshold, not
byte-identity of PNG encodings. No snapshot update was used to clear a defect.

Limits: in-memory synthetic booking only; unavailable input simulates booking
service503, not a real payment outage. No new axe, screen-reader, mobile,
parallel, other-browser, hostedCI, real-auth, financial or customer evidence.
The local role contract does not manufacture the narrated authorization defect.
L47/L49 fictional packets remain reading inputs; none of their alleged purchases,
roles, outages, retries or refund findings were reenacted as live observations.
