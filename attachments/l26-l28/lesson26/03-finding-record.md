# L26 attachment 3 — finding record and solution acceptance

Use [test/scenario](01-accessibility-test.md) and [offline setup](02-offline-setup.md).
Read full attachment `receipt-form-axe` in the run report and the saved `axe.json`.
Record observed results, not copied expected values:

- Source/bundle integrity and revision:
- OS, Node/npm, actual browser process/version, axe version:
- Command, scenario flag and exit code:
- Route/state/input: `/lesson26`, receipt form filled with `learner@example.test`:
- Scan region: `#checkout-review` (what is outside it?):
- Counts: violations / incomplete / passes / inapplicable:
- Per violation: ID, description, impact, node target, failure summary:
- Reproducible user effect supported by that observation:
- Per incomplete entry: rule/target and specific human review needed:
- Artifact paths and who can inspect them privately:
- Application fix, same-scope rerun command, observed result:
- Remaining uncertainty / manual accessibility work:

Expected teaching finding: `label` names `#receipt-email` with critical impact;
visible span text is not a programmatically associated label. Impact is axe's
severity indicator, not a full business-impact decision. The healthy label
solution must retain the input and region, clear that finding, and allow the
named textbox and native Tab assertion to pass. No rule suppression is a fix.

Narration distinguishes violations from incomplete results; keep that distinction.
Zero incomplete in the recorded reference run is not evidence every possible
manual check was settled. Passed and inapplicable rule counts are not WCAG scores.
The default axe rules on this one filled region do not cover hidden panels, other
states/routes, screen-reader speech, full keyboard journeys or all users.

Independent exercise: predict the rule before the negative run, inspect what it
actually reports, then restore the associated label and explain why the unchanged
scan now differs. Hand in both observed outcomes and the unchanged scope. A
passing assertion without the JSON, state and scope is insufficient evidence.
