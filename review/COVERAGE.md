# Risk-ordered capstone coverage

These entries describe the new capstone, not L45's supplied inventory.
Attach actual run records; a filename/expected count alone proves no execution.

|Priority|Behavior / impact|Evidence boundary|Status / next check|
|---|---|---|---|
|P1|UI promises saved confirmation|primary creates reference, reads exact record and asserts entire saved object; stored-defect proves the check detects pending|Local memory-store evidence, not durable DB; application owner must define real persistence contract before any separately approved extension|
|P1|Access boundary|fresh Admin and Shopper roles checked at /account then /admin;200/403|Synthetic dashboard only; no real authentication, refund, cross-account modification claim. Security/test owner reviews approved contract before scope expansion; do not reproduce a bypass|
|P1|Pricing/payment/refund outcomes|No price, charge, refund or billing model in this app|Explicit gap; real release cannot rely on this suite for financial correctness|
|P2|Dependency recovery|one specific booking POST fulfilled503, no visible reference; same input real201 + saved confirmation afterward|No payment outage, no crash/durability/count-of-zero assertion before retry; app owner must specify these before broader claims|
|P2|Responsive task|Earlier L29/30 local desktop/mobile route exists|New capstone selects800px desktop only; no new mobile or hosted run; use separate approved viewport route for future learner evidence|
|P2|Parallel/retry reliability|New three-repeat primary check, one worker, zero retries|Not parallel load/production reliability; earlier Stage6 evidence retained, not rerun. Investigate any first-fail/retry-pass before a decision|
|P3|Initial booking panel appearance|new reviewed800px panel, controlled margin defect|Scoped screenshot only; not old L28 or a full-site baseline. Decoration elsewhere deliberately excluded; revisit if semantic|
|P2|Keyboard/automated accessibility|primary uses keyboard; earlier L26 scoped axe route exists|No new axe/screen-reader result in this capstone; automated scans cannot establish whole-site conformance|
|P1|Pipeline/deployed build|local source digests + native JSON/HTML and terminal status|No hosted job/deployment/artifact ACL/retention verification. Report owner must review those separately; local pass is not a release permit|
