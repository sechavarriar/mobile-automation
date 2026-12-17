---
name: design-test-cases
description: Designs the test case matrix for one screen or flow of My Demo App (login, catalog, product detail, cart, checkout or a new one) from what the app shows and the project rules. Use it before writing tests. It does not write code.
argument-hint: "[screen or flow]"
---

# Design test cases

Screen or flow: $ARGUMENTS (if empty, ask which one).

Output: `docs/test-design/<screen>.md`. Do not create or edit any other file, except screen captures in `reports/design/` (ignored by git). The only git commands allowed are the ones in step 0.

## Steps

0. Run `git branch --show-current`. If it is not `main`, continue on that branch. If it is `main`:
   - Run `git status --porcelain`. If there are uncommitted changes, stop and ask the user what to do with them.
   - Otherwise run `git pull`, then `git switch -c test/<screen>` (for example `test/product-detail`), and tell the user the branch name.
   - If any command fails, stop and show the error. Never commit, push, stash or discard changes.
1. Read `.claude/qa-rules.md`.
2. Read what already exists for this screen: `features/`, `screens/` and `docs/test-design/`. Do not duplicate approved or automated cases.
3. Gather the evidence of how the screen looks and behaves: texts, messages, fields, buttons and element attributes. The sources are:
   - What the user provides: Inspector attributes, screenshots, notes.
   - What is already in the project.
   - The screen currently shown on the emulator, read with `adb` (see "Reading the screen" below). The user navigates to each screen or state and tells you when it is ready.

   If something is missing, list it under "Evidence needed" and ask for it. Never describe a screen or a message from memory.
4. List the screen's elements, the user actions, and the states it can be in (for example: logged out / logged in, empty cart / cart with items).
5. Design the cases applying:
   - **Equivalence partitioning:** valid and invalid inputs, and each persona in `support/users.ts`.
   - **Boundary values:** empty fields, minimum and maximum quantities, very long text.
   - **State transition:** how the screen changes the app state and what each state allows.
   - **Platform behavior:** only when it adds information: back button, app in background and back, rotation, keyboard covering elements.
   - **Accessibility:** missing or misleading `content-desc`, headings, announcements of messages.
6. Decide the expected outcome **before** running anything, from the sources in section 1 of the rules. Do not run the app to find out what it does.
7. Check that every assertion is strong (section 7 of the rules): it must not be able to pass by chance. One expected outcome per case: never accept "A or B" as an outcome. If several end states seem valid, assert only what the requirement needs (for example, "the login form is not shown again"), or list the question under "Contradictions and questions".
8. Drop the cases that add no new information. Quality over quantity.
9. A behavior that the app cannot meet by design is a finding (section 9 of the rules), not a test case.

## Reading the screen

Read only. These are the only device commands allowed:

| Command | What it gives |
|---|---|
| `adb devices` | Confirms that `emulator-5554` is connected |
| `adb exec-out uiautomator dump /dev/tty` | The screen as XML: every element with its `resource-id`, `text`, `content-desc`, `password`, `heading` and `bounds`. Ignore the trailing line "UI hierchary dumped to: /dev/tty" |
| `adb exec-out screencap -p > reports/design/<screen>-<state>.png` | A screenshot, to look at the layout and visible text |

- Never tap, type, swipe, press keys, install, clear data or change settings. The user drives the app; you only read what it shows.
- Stop Appium and Appium Inspector before dumping: while the UiAutomator2 server is running, `uiautomator dump` can fail.
- Reading the screen is not running the app to find out what it does (step 6). The expected outcome still comes from the sources in section 1 of the rules.
- In the matrix, cite each dump or screenshot in the "Evidence used" line with the screen, the state and the date.

## Format

```markdown
# Test design: <screen>

Evidence used: <Inspector session, screenshots, notes> (<date>)

| ID | Scenario | Technique | Persona / data | Expected outcome | Assertions | Source | Evidence | Tags | Status |
|---|---|---|---|---|---|---|---|---|---|
| LOG-01 | A registered shopper logs in | Equivalence | standard user | Product catalog, user logged in | Catalog title is "Products"; menu shows Log Out | APP_TEXT | Login screen lists bod@example.com as a valid user | @smoke @regression | proposed |

## Evidence needed
## Contradictions and questions
## Assumptions to approve
## New findings
## Dropped cases and reason
```

- `Scenario` is written in business language, as it will appear in Gherkin.
- `Evidence` points to the exact text, attribute or screenshot that supports the expected outcome. No evidence, no case.
- `ID` uses a three-letter prefix per screen (`LOG`, `CAT`, `PRD`, `CRT`, `CHK`) and a two-digit number.
- `Tags`: `@smoke` for the critical path, `@regression` for every case, plus `@negative` for negative cases.
- `Status` always starts as `proposed`. Only the user changes it to `approved` or `rejected`.
- New findings use the next free id (`A11Y-nn`, `OBS-nn`) and are not added to the rules: the user decides.

## Closing

Show a summary (cases per technique, evidence needed, assumptions, contradictions and new findings) and ask the user to approve or reject each case. Do not continue to writing tests.
