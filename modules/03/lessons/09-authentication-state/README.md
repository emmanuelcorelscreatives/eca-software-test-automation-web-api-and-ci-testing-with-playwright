# 9. Authentication State

[Course index](../../../../README.md)

## Learning objective

Create and consume approved authentication state for distinct test roles without embedding privileged credentials in test code.

## Materials

- [Role-specific Playwright files](resources/01-Role-specific-Playwright-files.txt) — Complete example for an authorized local storefront whose sign-in page has Email, Password, and Sign in controls; whose /account page exposes a test ID named account-role with Admin or Shopper text; and whose /admin page shows Admin dashboard to an admin and Access denied to a shopper. Replace these application-specific contracts with your authorized application's real ones.
- [Private local run](resources/02-Private-local-run.txt) — Supply approved account values without writing passwords into test code or typed shell commands, run the role checks, and check Git handling.

## Runnable synthetic local lifecycle

[Connected L8–L13 offline route](../../../../practice/stage2/START-HERE.md) reuses
adequate original fixture/cleanup code and supplies disposable local contracts,
inputs, defensive checks and expected outcomes. Its synthetic role-state factory
is not a real sign-in or assignment system. Historical downloads are unchanged.

## Check your understanding

Learners can reuse role-specific sessions securely and predictably.

## Next lesson

Next, learners will create unique records through supported APIs so tests begin with controlled data.
