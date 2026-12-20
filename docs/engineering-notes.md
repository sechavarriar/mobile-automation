# Engineering notes

[← Back to the README](../README.md)

How the project is organised, how to run it and how the CI works.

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

## Tags

`@smoke` is the critical path, kept to one scenario (a registered shopper logs in) so that pull request checks stay short; `@regression` is every scenario, `@negative` marks rejected actions, `@bug` marks scenarios that fail because of a known bug of the app, together with its finding (`@OBS-09`), and each scenario also has its case id (`@LOG-03`, `@CAT-02`, `@PRD-04`).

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

The workflow [`android-tests.yml`](../.github/workflows/android-tests.yml) has three jobs:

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

## Tooling notes

- **TypeScript 6.0, on purpose.** TypeScript 7 (the native compiler) does not ship the JavaScript API that `typescript-eslint` needs for type-aware rules, and `typescript-eslint` supports TypeScript up to 6.0. The version is pinned with `~6.0.3` so that an install never moves it to an unsupported release. Move to 7 when `typescript-eslint` supports it.
- **System error dialogs are hidden on the CI emulator.** A freshly booted emulator can show "Pixel Launcher isn't responding" over the app, which made the first scenario of a run fail now and then. The CI runs `adb shell settings put global hide_error_dialogs 1` before the tests. An app crash still fails the test and shows in the logcat.
- **The app start is checked with Android, not with an element search.** On the CI emulator the app can freeze on its loading screen after its data is cleared, and then an element search blocks for about 40 seconds. Before each scenario, the hook waits until Android reports the main screen as active; if the app is frozen, it closes and reopens it once and leaves a warning in the log.
- **Node from `.nvmrc`.** The CI reads the same file as developers, so there is one place to change the version. The `engines` field and `engine-strict` in `.npmrc` make `npm ci` fail fast on an older Node.
- **Allure 3, not the classic CLI.** It runs on Node, so neither the developer nor the CI needs Java to build the report.
- **Markdown is not formatted by Prettier.** The docs are mostly tables, and Prettier pads every cell: a one-word edit would rewrite the whole table in the diff.
