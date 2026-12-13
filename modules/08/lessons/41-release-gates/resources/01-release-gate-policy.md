Software Test Automation: Web, API and CI Testing with Playwright — Lesson 41: Release Gates
Resource: release-gate-policy.md
Purpose: A complete example release-gate policy to adapt to the project's risks, checks, and decision owners.

# Checkout release-gate policy

## Purpose and scope
Apply this policy to a release review for one identified application build, commit, and target environment. A pull-request merge check and approval to release are separate decisions. Record the evidence and the release outcome for the build under review; evidence from a different build does not clear it.

## Decision roles
- Release owner: records the release outcome and approves or refuses eligible exceptions.
- Test owner: confirms which checks ran, assesses test evidence, and investigates test reliability.
- Engineering owner: investigates and resolves suspected application defects.
- Environment owner: restores unavailable test infrastructure and helps obtain a valid rerun.
- Security owner: reviews authorization concerns and their impact.

Assign real people or team names to these roles before applying the policy.

## Check inventory
| Check | Class | Protected behavior and required evidence | Review owner |
| --- | --- | --- | --- |
| Critical checkout browser journey | Mandatory | User completes checkout and sees the correct primary outcome on the identified build | Test owner |
| Authorization checks | Mandatory | Users cannot access another user's protected order data | Test owner; security owner reviews concerns |
| Payment business-outcome check | Mandatory | The expected payment outcome is recorded correctly | Test owner |
| Target-build smoke check | Mandatory | Intended build is reachable and its essential entry path works in the target environment | Test owner; environment owner for outages |
| Lower-risk visual comparison | Advisory | Reviewed comparison and recorded disposition for the selected interface state | Visual-check owner, assigned by the release owner |

A mandatory check needs a completed execution and usable evidence for the build under review. A status indicator alone is not evidence that the intended work ran.

## Decision table
| Finding | Gate consequence | Decision path |
| --- | --- | --- |
| Confirmed authorization bypass, incorrect charge, or broken primary checkout outcome | BLOCK; hard stop | Engineering owner records the defect and affected build; security owner reviews an authorization concern. Fix and rerun relevant mandatory checks on the corrected build. No routine exception. |
| Other confirmed defect affecting a mandatory protected behavior | BLOCK | Engineering owner assesses impact and fixes or submits an eligible, documented exception request. Test owner verifies evidence. |
| Mandatory check fails and cause is unresolved | BLOCK | Test owner records failing step, build, environment, and available artifacts; assign investigation owner. Reassess after diagnosis. |
| Mandatory check fails on one attempt and passes on retry | BLOCK pending investigation | Test owner compares outcomes on the same build and investigates application, test, data, and environment causes. Retry success alone does not clear the gate. A bounded exception requires independent replacement evidence and approval. |
| Mandatory check did not run or produced unusable evidence | BLOCK | Environment owner restores dependencies where needed; test owner reruns against the identified build. Do not mark the missing result as an application defect or a pass. |
| Advisory check fails, with no mandatory behavior affected | PROCEED only after review and recording | Check owner records disposition, issue, and follow-up owner; release owner records the decision. Escalate if the finding affects mandatory behavior. |
| Advisory check did not run or produced unusable evidence | PROCEED only with a recorded gap | Release owner records missing evidence, its risk, and an owner and date for follow-up. Escalate if it reveals a gap in mandatory evidence. |
| All mandatory checks ran with usable passing evidence; no hard stop or unresolved mandatory failure remains | PROCEED | Release owner records the build, environment, evidence references, and decision. |

## Exception rule
Hard stops cannot receive a routine exception. For another mandatory condition, the release owner may consider a narrow, time-limited exception only when replacement evidence adequately covers the protected behavior and remaining risk is explicitly accepted. The test owner and engineering owner provide written assessments. The security owner also reviews any authorization concern. An exception request must include:
- Exact build, commit, and target environment.
- Failing or unavailable check and its protected behavior.
- Known impact, affected users, and remaining uncertainty.
- Independent replacement evidence and why it covers that behavior.
- Containment or rollback plan.
- Follow-up issue, owner, and expiry or next review date.
- Written assessments, approver, approval time, and final decision.

Approval is not a passing test result. Keep the original failure or evidence gap visible in the decision record.

## Hypothetical applications
1. An authorization check establishes that one user can read another user's order: BLOCK as a confirmed hard stop; engineering and security owners review it.
2. Checkout fails on the first attempt and passes on retry: BLOCK pending investigation; only the defined replacement-evidence and exception path can change the decision.
3. The mandatory checkout job never starts: BLOCK for unavailable evidence; restore the environment and rerun against the intended build.

## Evidence and decision record
For every review, record: build identifier; commit; target environment; mandatory checks and whether each actually ran; evidence references; advisory findings and gaps; confirmed defects; unresolved failures; approved exception details, if any; outcome of BLOCK, PROCEED, or APPROVED EXCEPTION; reason; release owner; and decision time. Review the execution behind status indicators: a skipped job can be displayed as successful without running its intended check.

Verified course plan date: 2026-11-04