# AI-assisted workflow

[← Back to the README](../README.md)

The [`.claude/`](../.claude/) folder holds the rules and tools used with Claude Code to grow coverage. The tests and the CI do not depend on it.

| Piece | Role |
|---|---|
| [`qa-rules.md`](../.claude/qa-rules.md) | The single reference: where expected values may come from, selector rules, waits, Gherkin style, assertion strength, security and what to do when the app changes |
| [`design-test-cases`](../.claude/skills/design-test-cases/SKILL.md) skill | Reads the screen on the emulator with read-only `adb` commands (the person drives the app) and proposes a test case matrix with evidence. Run on a clean `main`, it first creates the `test/<screen>` branch. When the screen already has a matrix, it reviews it instead: a verdict per case after an app change. It writes no code and waits for approval |
| [`write-tests`](../.claude/skills/write-tests/SKILL.md) skill | Implements only the approved cases, never guesses a selector, proves that each new assertion can fail, and updates the README coverage, the findings and the assumptions |
| [`open-pr`](../.claude/skills/open-pr/SKILL.md) skill | Runs the static checks and drafts the pull request from the whole branch, in the repository template, including what was not checked. It stops if the tests or the design changed but the README, the findings or the assumptions did not, and it pushes only after the person approves the text |
| [`test-reviewer`](../.claude/agents/test-reviewer.md) agent | A read-only review against the rules and the approved design. The login tests went through three review rounds before merge |

## Adding coverage for a screen

1. `/design-test-cases product detail`: creates `test/product-detail` when run on `main`, reads the screen and proposes the matrix in `docs/test-design/`.
2. The person approves or rejects each case and the findings.
3. `/write-tests product detail`: implements only the approved cases, runs them and updates the README, the findings and the assumptions.
4. The `test-reviewer` agent reviews the tests against the rules and the design.
5. `/open-pr`: runs the static checks, drafts the pull request and pushes after the person approves the text.

## When the app changes

A test that fails after a new app version is triaged before anything is touched:

| What changed | What is updated | Design again? |
|---|---|---|
| Structure only (layout, `resource-id`, element order) | Only the Screen Object getters. Features, steps and expected values stay, and the unchanged scenarios passing proves the behavior is the same | No |
| An expected value (a text, a message, a price) | The matrix row, with the new evidence and the person's approval, then the test | Only that case |
| Behavior (a rule, a flow, a state) | `/design-test-cases` reviews the existing matrix and gives each case a verdict; `/write-tests` applies the approved ones | Only the affected cases |

Every matrix records the app version its evidence comes from (today 2.3.0), so a new APK shows which designs need a review.

**Key rule:** a failing test never gets its expected value changed so that it turns green. Either the test is wrong, and the evidence shows it, or the app is wrong, and it becomes a finding.
