# Software Test Automation: Web, API and CI Testing with Playwright

Emmanuel Corels Academy

Learn practical test engineering by building one complete Playwright quality suite from the ground up. Across 49 lectures and eight progressive stages, you will move from risk analysis and browser automation to fixtures, API verification, controlled failure simulation, accessibility, visual checks, parallel execution, flake diagnosis, CI reporting, and release-quality review. Every stage contributes a working component to the final project and includes a guided build followed by a diagnostic challenge. By the end, you will have a repeatable suite for a supplied retail application, an evidence pack that explains important failures, and a release report that distinguishes confirmed defects, flaky checks, and remaining coverage gaps.

## Using these materials

Work through the modules in order. Each lesson page identifies its objective and supplied resources. Read setup instructions in each resource before running commands; examples can be lesson-specific rather than parts of one runnable application. Use an isolated practice environment and synthetic data, not production credentials or systems. Cloud and hosted-service exercises may incur charges; review prerequisites and cleanup instructions first.

Expected results in exercises are expectations, not a claim that a test was executed on your machine. Retain your observations and compare them with the stated checks.

## Runnable companion (local web, API and CI)

Start with [the integrated booking lab](lab/README.md). The root `package.json`,
lockfile and Playwright config run a real synthetic booking service, browser/API
checks and a deliberate backend-mismatch challenge. `npm ci`,
`npx playwright install chromium`, then `npm test` run locally with no credentials.
See the lab guide for bounded commands, expected counts, reports, lesson mapping,
and explicit remaining coverage gaps. Original lesson downloads below are retained
as separate examples; do not combine all their conflicting servers/configs into
this companion. The supplied GitHub workflow has not been executed remotely.

## Curriculum

### 1. Course Introduction and Landing-Page Video

- [1. Course Introduction and Landing-Page Video](modules/01/lessons/01-course-introduction-and-landing-page-video/README.md)

### 2. Stage 1: Risk and Test Foundations

- [2. Test Scope](modules/02/lessons/02-test-scope/README.md)
- [3. Playwright Setup](modules/02/lessons/03-playwright-setup/README.md)
- [4. Locators](modules/02/lessons/04-locators/README.md)
- [5. Assertions and Waiting](modules/02/lessons/05-assertions-and-waiting/README.md)
- [6. Guided Build: Risk and Test Foundations](modules/02/lessons/06-guided-build-risk-and-test-foundations/README.md)
- [7. Challenge and Review: Risk and Test Foundations](modules/02/lessons/07-challenge-and-review-risk-and-test-foundations/README.md)

### 3. Stage 2: Fixtures and Data Lifecycle

- [8. Fixtures](modules/03/lessons/08-fixtures/README.md)
- [9. Authentication State](modules/03/lessons/09-authentication-state/README.md)
- [10. Data Creation](modules/03/lessons/10-data-creation/README.md)
- [11. Cleanup](modules/03/lessons/11-cleanup/README.md)
- [12. Guided Build: Fixtures and Data Lifecycle](modules/03/lessons/12-guided-build-fixtures-and-data-lifecycle/README.md)
- [13. Challenge and Review: Fixtures and Data Lifecycle](modules/03/lessons/13-challenge-and-review-fixtures-and-data-lifecycle/README.md)

### 4. Stage 3: API and Browser Coverage

- [14. API Requests](modules/04/lessons/14-api-requests/README.md)
- [15. Browser Journeys](modules/04/lessons/15-browser-journeys/README.md)
- [16. Negative Cases](modules/04/lessons/16-negative-cases/README.md)
- [17. Cross-Layer Verification](modules/04/lessons/17-cross-layer-verification/README.md)
- [18. Guided Build: API and Browser Coverage](modules/04/lessons/18-guided-build-api-and-browser-coverage/README.md)
- [19. Challenge and Review: API and Browser Coverage](modules/04/lessons/19-challenge-and-review-api-and-browser-coverage/README.md)

### 5. Stage 4: Mocks and Failure Simulation

- [20. Network Interception](modules/05/lessons/20-network-interception/README.md)
- [21. Failure Cases](modules/05/lessons/21-failure-cases/README.md)
- [22. Deterministic Time](modules/05/lessons/22-deterministic-time/README.md)
- [23. Contract Drift](modules/05/lessons/23-contract-drift/README.md)
- [24. Guided Build: Mocks and Failure Simulation](modules/05/lessons/24-guided-build-mocks-and-failure-simulation/README.md)
- [25. Challenge and Review: Mocks and Failure Simulation](modules/05/lessons/25-challenge-and-review-mocks-and-failure-simulation/README.md)

### 6. Stage 5: Accessibility and Visual Checks

- [26. Accessibility Automation](modules/06/lessons/26-accessibility-automation/README.md)
- [27. Keyboard Journeys](modules/06/lessons/27-keyboard-journeys/README.md)
- [28. Visual Baselines](modules/06/lessons/28-visual-baselines/README.md)
- [29. Viewport Projects](modules/06/lessons/29-viewport-projects/README.md)
- [30. Guided Build: Accessibility and Visual Checks](modules/06/lessons/30-guided-build-accessibility-and-visual-checks/README.md)
- [31. Challenge and Review: Accessibility and Visual Checks](modules/06/lessons/31-challenge-and-review-accessibility-and-visual-checks/README.md)

### 7. Stage 6: Parallelism and Flake Diagnosis

- [32. Workers and Sharding](modules/07/lessons/32-workers-and-sharding/README.md)
- [33. Retries](modules/07/lessons/33-retries/README.md)
- [34. Traces and Artifacts](modules/07/lessons/34-traces-and-artifacts/README.md)
- [35. Root-Cause Analysis](modules/07/lessons/35-root-cause-analysis/README.md)
- [36. Guided Build: Parallelism and Flake Diagnosis](modules/07/lessons/36-guided-build-parallelism-and-flake-diagnosis/README.md)
- [37. Challenge and Review: Parallelism and Flake Diagnosis](modules/07/lessons/37-challenge-and-review-parallelism-and-flake-diagnosis/README.md)

### 8. Stage 7: CI and Reporting

- [38. Pipeline Setup](modules/08/lessons/38-pipeline-setup/README.md)
- [39. Secrets and Environments](modules/08/lessons/39-secrets-and-environments/README.md)
- [40. Result Reporting](modules/08/lessons/40-result-reporting/README.md)
- [41. Release Gates](modules/08/lessons/41-release-gates/README.md)
- [42. Guided Build: CI and Reporting](modules/08/lessons/42-guided-build-ci-and-reporting/README.md)
- [43. Challenge and Review: CI and Reporting](modules/08/lessons/43-challenge-and-review-ci-and-reporting/README.md)

### 9. Stage 8: Capstone Quality Review

- [44. Seeded Defect Challenge](modules/09/lessons/44-seeded-defect-challenge/README.md)
- [45. Coverage Review](modules/09/lessons/45-coverage-review/README.md)
- [46. Maintenance Plan](modules/09/lessons/46-maintenance-plan/README.md)
- [47. Release Recommendation](modules/09/lessons/47-release-recommendation/README.md)
- [48. Guided Build: Capstone Quality Review](modules/09/lessons/48-guided-build-capstone-quality-review/README.md)
- [49. Challenge and Review: Capstone Quality Review](modules/09/lessons/49-challenge-and-review-capstone-quality-review/README.md)
