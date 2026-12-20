# Mobile automation: My Demo App (Android)

[![Android tests](https://github.com/sechavarriar/mobile-automation/actions/workflows/android-tests.yml/badge.svg)](https://github.com/sechavarriar/mobile-automation/actions/workflows/android-tests.yml)

**Latest test report:** [sechavarriar.github.io/mobile-automation](https://sechavarriar.github.io/mobile-automation/) (Allure, published from `main`)

End-to-end tests for [Sauce Labs My Demo App](https://github.com/saucelabs/my-demo-app-android) 2.3.0 on Android, written in plain-language Gherkin and run on an emulator in GitHub Actions on every pull request.

**Stack:** WebdriverIO 10 · Appium 4 (UiAutomator2) · Cucumber · TypeScript · Allure · ESLint · Prettier · GitHub Actions

## What this project shows

- **Readable scenarios.** Every scenario can be read by someone who is not technical: one behavior, one `When`, one `Then`, and outcomes written as "should".
- **Test design before code.** Each case comes from a reviewed matrix in [`docs/test-design/`](docs/test-design/login.md), with its technique, its expected value and where that value comes from (the app text or the platform behavior, never a guess).
- **Reliable runs.** Every scenario starts from a clean app, the waits are explicit, and every assertion was made to fail once to prove that it can catch a real failure.
- **Static checks before any device.** ESLint reads the TypeScript types, so it fails on a missing `await`, the most common cause of flaky WebdriverIO tests. Prettier keeps one code style, whoever writes the code, people or AI skills.
- **CI on a real emulator.** Android 14 runs on GitHub's Linux runners with hardware acceleration. When a test fails, the run keeps a screenshot, the Android log and the Appium log.
- **AI with a human in charge.** Claude Code skills design the cases and write the tests, and a read-only agent reviews them. All of them follow written rules, and a person approves each test design before any code is written ([details](#ai-assisted-workflow)).

## Coverage

| Area | Scenarios | Includes |
|---|---|---|
| Login | 11 | Valid and locked out users, log out, empty fields, password masking, keyboard, Back button, leaving and coming back to the app, autofill from the user list |
| Catalog | 7 | Default order, sorting by name and by price, order kept after viewing a product, opening a product, rating a product |
| Product detail | 9 | Adding to the cart, quantity up and down, quantity limits at zero, adding the same product twice, rating, quantity kept after leaving the app |
| Cart | 11 | Products, quantities and totals, changing a quantity, removing products, the empty cart, the cart kept after logging in, and two products that the app does not add correctly |
| Checkout | 16 | Logging in to check out, shipping and payment details, required and optional fields, reviewing the order, a different billing address, completing the purchase, the empty cart afterwards, and three problems of the app |

Tags: `@smoke` is the critical path, kept to one scenario (a registered shopper logs in) so that pull request checks stay short; `@regression` is every scenario, `@negative` marks rejected actions, `@bug` marks scenarios that fail because of a known bug of the app, together with its finding (`@OBS-09`), and each scenario also has its case id (`@LOG-03`, `@CAT-02`, `@PRD-04`).

## Project structure

```
features/          Gherkin scenarios, one file per screen or flow
steps/             Step definitions: they translate Gherkin into calls to the screens
screens/           Screen Objects: selectors and actions for each screen, no assertions
support/           Hooks (clean app before each scenario), app helpers, test users, parameter types
scripts/           The test results summary for the CI run page
docs/test-design/  Approved test case matrices
.claude/           QA rules, skills and agent for the AI-assisted workflow
.github/workflows/ CI pipeline
.github/pull_request_template.md  Why / What changes / How it was checked, for every pull request
.github/dependabot.yml  Weekly dependency update pull requests
.vscode/           Links the Cucumber extension to the step definitions
wdio.conf.ts       WebdriverIO, Appium and Cucumber configuration
allurerc.ts        Allure report configuration: where the history is kept
eslint.config.mjs  ESLint with type-aware rules
.prettierrc.json   Prettier code style
.nvmrc, .npmrc     Node version for developers and the CI; npm refuses an older Node
```

## Run locally

**Requirements**

- Node.js 24.22.1 or later (the version is in `.nvmrc`). With an older Node, `npm ci` stops with an engine error instead of failing later in the Allure reporter.
- JDK 17
- Android SDK with an emulator. The project uses API 34 (`google_apis`, x86_64, Pixel 6 profile) with **4 GB of RAM**. With 2 GB the emulator became unstable during long runs.
- The [APK](https://github.com/saucelabs/my-demo-app-android/releases/download/2.3.0/mda-2.3.0-27.apk) saved as `apps/mda-2.3.0-27.apk`. It is not committed to the repository.

Appium and the UiAutomator2 driver are project dependencies, so `npm ci` installs them at the versions the CI uses. You do not need a global Appium.

**Steps**

1. Start the emulator. The configuration expects it at `emulator-5554`, the first emulator that starts.
2. Install and run:

```bash
npm ci
npm run test:smoke
```

| Command | Runs |
|---|---|
| `npm test` | Every scenario |
| `npm run test:smoke` | The critical path, in about 30 seconds |
| `npm test -- --cucumberOpts.tags="@LOG-02 or @LOG-05"` | Any tag expression |
| `npm run typecheck` | The TypeScript compiler, without running tests |
| `npm run lint` | ESLint, with type-aware rules |
| `npm run format` | Prettier: formats the code |
| `npm run format:check` | Prettier: only checks the format, as the CI does |
| `npm run report` | Builds the Allure report from the last run and opens it on `127.0.0.1` |
| `npm run report:generate` | Builds the Allure report in `allure-report/` without opening it, as the CI does |
| `npm run report:summary` | Prints the results of the last run as a table, the same summary the CI shows on the run page |

When a scenario fails, in a step or in a hook, the screenshot and the Android log are saved in `reports/` and attached to that test in the Allure report. Errors say what the shopper should have seen ("The product catalog was not shown"), not which selector timed out.

## Continuous integration

The workflow [`android-tests.yml`](.github/workflows/android-tests.yml) has three jobs:

| Job | What it does | Time |
|---|---|---|
| `static-checks` | Type-check, lint and format check. No device needed | Under a minute |
| `tests` | Downloads the APK, starts an Android 14 emulator and runs the tests. It starts only if `static-checks` passed | About 3 minutes |
| `publish-report` | Publishes the Allure report to GitHub Pages. Only on `main`, and only when `tests` ran | Under a minute |

Which tests run depends on the trigger:

| Trigger | Tests |
|---|---|
| Pull request or push to `main` | `@smoke` |
| Every night at 07:00 UTC | `@regression and not @bug`: known app bugs are left out, so a red night means something new |
| Manual (**Run workflow**) | Any Cucumber tag expression, for example `@LOG-02 or @LOG-05` |

- **Protected `main`.** Changes reach `main` only through a pull request, after both jobs pass.
- **Summary on the run page.** Every run shows a table with passed, failed and broken scenarios, the names of the ones that did not pass and where to find the report, without downloading anything.
- **Allure report on every run.** It is built even when tests fail and uploaded as the `allure-report` artifact (14 days), pull requests included. On `main` it is also published to [GitHub Pages](https://sechavarriar.github.io/mobile-automation/), whose environment only accepts `main`.
- **Report history.** The published report shows trends and flaky tests from `history/history.jsonl`. The CI downloads the file from GitHub Pages before it builds the report and publishes it again with the report. Only the nightly regression adds a line (the last 50 are kept): merges and pull requests run `@smoke` only, and a report where a test did not run would cut that test's history short. They still read the history to show trends.
- **Evidence on failure.** The screenshot of the failed scenario, the Android log (logcat) and the Appium log are uploaded as the `test-evidence` artifact and kept for 7 days.
- **Supply chain.** The APK is verified against its SHA-256 checksum before it is installed. The third-party emulator action is pinned to a commit SHA, and the official GitHub actions are pinned to a major version. Dependabot opens one grouped pull request a week for npm packages and one for actions, including the pinned SHA, and the CI checks each one before it is merged. TypeScript only gets patch updates, because of the `typescript-eslint` limit in the Tooling notes, and `@types/node` stays on the Node major in `.nvmrc`. Dependabot groups major updates with the rest, so run the full regression before merging one that moves Appium or the driver to a new major.
- **No script injection.** The manual tag expression reaches the shell through an environment variable, never pasted into the command.

## AI-assisted workflow

The [`.claude/`](.claude/) folder holds the rules and tools used with Claude Code to grow coverage. The tests and the CI do not depend on it.

| Piece | Role |
|---|---|
| [`qa-rules.md`](.claude/qa-rules.md) | The single reference: where expected values may come from, selector rules, waits, Gherkin style, assertion strength, security and what to do when the app changes |
| [`design-test-cases`](.claude/skills/design-test-cases/SKILL.md) skill | Reads the screen on the emulator with read-only `adb` commands (the person drives the app) and proposes a test case matrix with evidence. Run on a clean `main`, it first creates the `test/<screen>` branch. When the screen already has a matrix, it reviews it instead: a verdict per case after an app change. It writes no code and waits for approval |
| [`write-tests`](.claude/skills/write-tests/SKILL.md) skill | Implements only the approved cases, never guesses a selector, proves that each new assertion can fail, and updates the README coverage, findings and assumptions |
| [`open-pr`](.claude/skills/open-pr/SKILL.md) skill | Runs the static checks and drafts the pull request from the whole branch, in the repository template, including what was not checked. It stops if the tests or the design changed but the README did not, and it pushes only after the person approves the text |
| [`test-reviewer`](.claude/agents/test-reviewer.md) agent | A read-only review against the rules and the approved design. The login tests went through three review rounds before merge |

### Adding coverage for a screen

1. `/design-test-cases product detail`: creates `test/product-detail` when run on `main`, reads the screen and proposes the matrix in `docs/test-design/`.
2. The person approves or rejects each case and the findings.
3. `/write-tests product detail`: implements only the approved cases, runs them and updates the README.
4. The `test-reviewer` agent reviews the tests against the rules and the design.
5. `/open-pr`: runs the static checks, drafts the pull request and pushes after the person approves the text.

### When the app changes

A test that fails after a new app version is triaged before anything is touched:

| What changed | What is updated | Design again? |
|---|---|---|
| Structure only (layout, `resource-id`, element order) | Only the Screen Object getters. Features, steps and expected values stay, and the unchanged scenarios passing proves the behavior is the same | No |
| An expected value (a text, a message, a price) | The matrix row, with the new evidence and the person's approval, then the test | Only that case |
| Behavior (a rule, a flow, a state) | `/design-test-cases` reviews the existing matrix and gives each case a verdict; `/write-tests` applies the approved ones | Only the affected cases |

Every matrix records the app version its evidence comes from (today 2.3.0), so a new APK shows which designs need a review.

**Key rule:** a failing test never gets its expected value changed so that it turns green. Either the test is wrong, and the evidence shows it, or the app is wrong, and it becomes a finding.

## Findings

Accessibility and UX issues found while designing the tests. They are reported here instead of being hidden in the tests.

| Id | Finding |
|---|---|
| A11Y-01 | The username and password fields, and every field of the checkout, have no accessible name. A screen reader announces them only as "edit box" |
| A11Y-02 | The "Products" title has the content description "title", which replaces the visible text for screen readers, and it is not marked as a heading |
| A11Y-03 | The login error messages are not announced when they appear (`live-region` is off) |
| A11Y-04 | The Login button is announced as "Tap to login with given credentials" instead of its visible name, "Login" |
| A11Y-05 | Every user in the login list is announced as "Tap to use this username for login", so a screen reader user cannot tell which user they pick, or that alice is locked out |
| A11Y-06 | The app is locked to portrait, against WCAG 2.1 SC 1.3.4 (Orientation) |
| A11Y-07 | The "Login" title is not marked as a heading, so it cannot be reached with heading navigation |
| A11Y-08 | In the catalog, every product name is announced as "Product Title" and every price as "Product Price", so a screen reader user cannot tell products apart |
| A11Y-09 | The rating stars, in the catalog, on the product detail, in the cart and in the order review, have no accessible name and do not expose the current rating |
| A11Y-10 | The sort button is announced as "Shows current sorting order and displays available sorting options", but it never says which order is active |
| A11Y-11 | The sort dialog does not expose which option is selected; the selection is only a tick image |
| A11Y-12 | The cart button is announced as "View cart" without the number of items in it |
| A11Y-13 | On the product detail, the chosen colour is not exposed as selected; the only sign is a ring image, and the colour options have no accessible name |
| A11Y-14 | The quantity on the product detail and in the cart has no label, so a screen reader announces only a number |
| A11Y-15 | The Add to cart button is announced as "Tap to add product to cart" instead of its visible name, "Add to cart" |
| A11Y-16 | The product image, on the product detail, in the cart and in the order review, is announced as "Displays selected product" for every product, instead of naming the product |
| A11Y-17 | At quantity 0 the "−" button does nothing, but it is announced as enabled and looks the same as at quantity 1 |
| A11Y-18 | In the cart and in the order review, the chosen colour is only a coloured circle, announced the same for every colour, so a screen reader user or a colour-blind shopper cannot tell which colour is in the cart |
| A11Y-19 | In the cart, the Remove Item button is announced as "Removes product from cart", without its visible name or which product it removes |
| A11Y-20 | The Proceed To Checkout button is announced as "Confirms products for checkout" instead of its visible name |
| A11Y-21 | The checkout buttons and the billing checkbox are announced with a description instead of their visible name: "To Payment" is "Saves user info for checkout" and "Place Order" is "Completes the process of checkout" |
| A11Y-22 | The "?" icon next to Security Code has no accessible name and cannot be tapped, so the help it suggests is not available to anyone |
| A11Y-23 | In the payment step, the error icons of Full Name and Card Number have no accessible name. Card Number has no message either (OBS-14), so a screen reader user does not learn that it is wrong |
| OBS-01 | Login accepts any username and password except the locked out user, although the screen suggests that only the listed users are valid. Treated as a known limitation of the demo app |
| OBS-02 | The locked out message appears under the password field, so the user may think the password is wrong when the problem is the account |
| OBS-03 | With both fields empty, only "Username is required" appears. The user learns about the missing password only on a second attempt |
| OBS-04 | In the catalog, tapping a product's name does nothing; only the image opens the product |
| OBS-05 | The "Test.allTheThings() T-Shirt" products are shown with photos of long-sleeve sweatshirts |
| OBS-06 | The catalog sells "Sauce Labs Backpack (green)" as its own product, and "Sauce Labs Backpack" also offers a Green colour in another shade, so the name does not tell the shopper which green they get |
| OBS-07 | On the product detail, choosing another colour does not change the product image, so the shopper cannot see the colour they chose. The cart shows the same image |
| OBS-08 | With one product, the total in the cart and in the order review reads "1 Items" instead of "1 Item" |
| OBS-09 | Tapping the second product in the catalog closes the app (crash), whatever the sort order. It also happened with products further down the list, so some products cannot be opened or added to the cart, such as "Sauce Labs Bike Light". CRT-10 fails until the app is fixed |
| OBS-10 | One tap on Add to cart adds 10 "Sauce Labs Bolt T-Shirt" instead of 1. CRT-11 fails until the app is fixed |
| OBS-11 | When the shopper goes through the checkout again without closing the app, a different billing address replaces the delivery address, so the order would go to the wrong place. CHK-16 fails until the app is fixed |
| OBS-12 | The order review does not show Address Line 2 of the delivery address, although it shows it for the billing address. CHK-07 fails until the app is fixed |
| OBS-13 | The payment step accepts an incomplete card number ("4111") and an expired date ("03/20"). Treated as a known limitation of the demo app |
| OBS-14 | An empty card number gets a red border and an icon but no message. The other empty payment fields say "Value looks invalid." instead of saying that they are required. CHK-14 fails until the app is fixed |
| OBS-15 | Two messages of the shipping step look cut off: "Please provide your zip" and "Please provide your". The second one does not say what is missing |
| OBS-16 | "Checkout Complete" still shows "1" on the cart icon until the shopper goes back to the catalog, so they may think that the order was not placed |
| OBS-17 | The order review shows the full card number, and the security code is visible while it is typed |
| OBS-18 | The delivery cost first appears in the order review, below the visible area, so the total goes up without an explanation next to it |

## Assumptions

Expected outcomes that come from the team's own judgment, not from something the app states (source `ASSUMPTION` in the test design). Each one was approved by the user.

| Case | Assumption | Approved |
|---|---|---|
| LOG-03 | After a refused login, the standard user can still log in normally in the same session | 2026-12-15 |
| LOG-04 | The logged out state is shown by the menu: Log In is offered and Log Out is not | 2026-12-15 |
| LOG-09, LOG-10 | A login with an empty username or password is refused | 2026-12-15 |
| CAT-06 | Tapping a product's image in the catalog opens that product's detail | 2026-12-16 |
| PRD-04, PRD-09 | At quantity 0 only Add to cart is disabled, and it is enabled again at quantity 1 | 2026-12-17 |
| PRD-11 | At quantity 0 the "−" button does nothing, so the quantity stops at zero | 2026-12-17 |
| CRT-06 | Products added while logged out stay in the cart after logging in | 2026-12-19 |
| CRT-08 | At quantity 1 in the cart, the "−" button removes the product | 2026-12-19 |
| CHK-01, CHK-02 | A shopper who is not logged in is asked to log in before checking out, and then continues with the checkout | 2026-12-20 |
| CHK-04 | The cart is empty once the shopper goes back to the catalog after a purchase | 2026-12-20 |
| CHK-06, CHK-07, CHK-08 | The order review shows the whole delivery address and the payment method | 2026-12-20 |
| CHK-09 | The shopper can enter a billing address different from the shipping one, and the order review shows it | 2026-12-20 |

## Tooling notes

- **TypeScript 6.0, on purpose.** TypeScript 7 (the native compiler) does not ship the JavaScript API that `typescript-eslint` needs for type-aware rules, and `typescript-eslint` supports TypeScript up to 6.0. The version is pinned with `~6.0.3` so that an install never moves it to an unsupported release. Move to 7 when `typescript-eslint` supports it.
- **System error dialogs are hidden on the CI emulator.** A freshly booted emulator can show "Pixel Launcher isn't responding" over the app, which made the first scenario of a run fail now and then. The CI runs `adb shell settings put global hide_error_dialogs 1` before the tests. An app crash still fails the test and shows in the logcat.
- **The app start is checked with Android, not with an element search.** On the CI emulator the app can freeze on its loading screen after its data is cleared, and then an element search blocks for about 40 seconds. Before each scenario, the hook waits until Android reports the main screen as active; if the app is frozen, it closes and reopens it once and leaves a warning in the log.
- **Node from `.nvmrc`.** The CI reads the same file as developers, so there is one place to change the version. The `engines` field and `engine-strict` in `.npmrc` make `npm ci` fail fast on an older Node.
- **Allure 3, not the classic CLI.** It runs on Node, so neither the developer nor the CI needs Java to build the report.
- **Markdown is not formatted by Prettier.** The docs are mostly tables, and Prettier pads every cell: a one-word edit would rewrite the whole table in the diff.
