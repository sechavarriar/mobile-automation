---
name: write-tests
description: Turns an approved test case matrix into Gherkin scenarios, step definitions and Screen Objects with WebdriverIO, Appium and Cucumber in TypeScript. Use it after design-test-cases. It never changes expected values.
argument-hint: "[screen or flow]"
---

# Write tests

Screen or flow: $ARGUMENTS (if empty, ask which one).

## Before writing

0. Run `git branch --show-current`. If the branch is `main`, stop and ask the user to create a branch first (for example `test/<screen>`). Do not create or switch branches yourself.
1. Read `.claude/qa-rules.md` and `docs/test-design/<screen>.md`.
2. If the matrix does not exist or has no `approved` cases, stop and say so. Implement only `approved` cases that are not automated yet.
   - If the matrix has a `## Review` section, apply only its approved verdicts (section 12 of the rules): `structure changed` touches only `screens/`; `value changed` updates the expected value exactly as approved; `behavior changed` and new cases are implemented like any new case; `obsolete` cases are removed from the feature. Then update the matrix's "App version" line.
3. If an approved case breaks a rule (for example, an "A or B" outcome or an assertion that can pass by chance), do not implement it: list it in the report and ask the user.
4. Read the login implementation: `features/login.feature`, `steps/login.steps.ts`, `screens/`, `support/`. It is the reference pattern: copy its structure and naming, do not invent another one.
5. Reuse existing steps, screen getters and screen actions. Create a new one only when none fits.
6. Every new selector must come from the evidence in the matrix or from Inspector attributes the user provides, and follow section 4 of the rules. Never guess a selector. If one is missing, stop and ask for the element's attributes.

## What to write

| File | Content |
|---|---|
| `features/<screen>.feature` | One `Scenario` per case, in the business language of the matrix `Scenario` column. Tags: the case id (`@LOG-03`) plus the matrix tags |
| `screens/` | New getters and actions on the existing screen classes, or a new class for a new screen. No assertions |
| `steps/<screen>.steps.ts` | Only the steps this screen needs. Assertions live here. Shared steps stay where they are |
| `support/` | Test data (personas in `users.ts`) and hooks. Nothing else unless justified |
| `README.md` | The Coverage row for the screen (scenario count and what it includes) and the numbers: scenarios, screens and findings at the top, findings wherever they are repeated, and scenarios that fail because of the app. It is the page for recruiters and other non-technical readers: keep it short and leave the detail in `docs/` |
| `docs/findings.md`, `docs/assumptions.md` | The findings and assumptions approved in the matrix. Same plain wording as the existing rows; the full detail stays in the matrix and in `qa-rules.md` |

- Expected outcomes, texts and personas are copied exactly from the matrix.
- Gherkin follows section 6 of the rules: a non-technical reader must understand it.
- No `any`, no selectors in steps, no fixed pauses, no repeated logic.
- Relative imports end in `.js`.

## Verify

1. Type-check: `npx tsc --noEmit`.
2. Check that the emulator is running (`adb devices` shows `device`). If not, stop and ask the user to start it.
3. Run only this feature: `npx wdio run ./wdio.conf.ts --spec ./features/<screen>.feature`.
4. Sort the failures:
   - **Test code error** (does not compile, undefined step, wrong selector, missing wait): fix it.
   - **Assertion not met:** leave it red. Do not touch the expected value.
   - If unsure which one it is, leave it red and report it.
5. Prove each new assertion can fail (section 7 of the rules): change the expected value once, run, confirm the failure, and restore it. Confirm with `git diff` that nothing was left changed.
6. Run the whole suite (`npm test`) to confirm that the existing scenarios still pass.
7. Check that the documents match: the Coverage count equals the case id tags in `features/<screen>.feature`, the README numbers equal the totals (scenarios, `@bug` scenarios, rows in `docs/findings.md`), and every approved finding and assumption of the matrix is listed in `docs/`.

## Closing

Report the files created or changed (including the README and `docs/`), the cases implemented, how many pass and fail, each failure with expected and received values, the cases not implemented and why, and how each assertion was proven to fail. Recommend running the `test-reviewer` agent. Do not commit.
