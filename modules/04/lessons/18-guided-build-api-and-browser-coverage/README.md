# 18. Guided Build: API and Browser Coverage

[Course index](../../../../README.md)

## Learning objective

Add API coverage and cross-layer verification to the critical browser journey.

## Materials

- [Local booking application](resources/01-Local-booking-application.txt) — A small live application for the guided demonstration; save as app.mjs in an existing Node.js Playwright project.
- [Playwright configuration](resources/02-Playwright-configuration.txt) — Example configuration for running the booking application with the existing Playwright installation; save as playwright.config.ts or merge these settings into the course project configuration.
- [API and browser coverage test](resources/03-API-and-browser-coverage-test.txt) — Two independent tests: one checks the service create-and-read behavior; the other checks the browser journey and reads back its saved booking. Save as tests/booking-coverage.spec.ts.
- [Run command](resources/04-Run-command.txt) — Execute only the two guided-build checks in the existing Playwright project.
- [Implementation references](resources/05-Implementation-references.txt) — Reference notes for the Playwright APIs used in the example.

## Runnable repository companion

[Local booking quality suite](../../../../lab/README.md). Run `npm test` from the repository root for the integrated API and browser checks. This companion checks stored state in a fresh in-memory store, not persistence across server restarts.

## Check your understanding

Learners have connected browser behavior, service checks, and persisted outcomes in one coherent suite.

## Next lesson

Next, learners will diagnose a deliberately misleading interface success backed by an incorrect stored result.
