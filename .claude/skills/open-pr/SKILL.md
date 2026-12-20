---
name: open-pr
description: Opens a pull request for the current branch, or updates the open one, with a description that follows the repository template and says what was and was not checked. Use it when a branch is ready for review. It shows the title and description and waits for approval before it pushes.
argument-hint: "[optional notes for the description]"
---

# Open a pull request

Notes from the user: $ARGUMENTS

## Before writing

0. Run `git branch --show-current`. If it is `main`, stop: changes reach `main` only through a pull request from another branch.
1. Read `.claude/qa-rules.md` (section 11, attribution) and `.github/pull_request_template.md`.
2. Run `git status --porcelain`. If there are uncommitted changes, stop and ask the user whether they belong in this pull request. Never commit them yourself.
3. Run `git fetch origin main`, then read `git log origin/main..HEAD` and `git diff origin/main...HEAD`. The description covers every commit on the branch, not only the last one.
4. Run `gh pr list --head <branch> --state open`. If a pull request is already open, the skill updates its description instead of opening another one.

## Checks

5. Run `npm run typecheck`, `npm run lint` and `npm run format:check`. If one fails, stop and show the error: do not open a pull request that the CI will reject.
6. Tests need the emulator, so do not run them on your own. If the branch changes `features/`, `steps/`, `screens/`, `support/` or `wdio.conf.ts`, ask the user which tags they ran and with what result, and write down only what they say.
7. If the branch changes `features/`, `docs/test-design/` or the findings in `qa-rules.md` but not the documents that summarise them, stop and tell the user which ones look out of date: the numbers and Coverage in `README.md`, `docs/findings.md` or `docs/assumptions.md`. Do not edit them yourself; continue only if the user says it is not needed.

## The description

8. Fill the three sections of the template:
   - **Why**: the problem or the goal, with the link to the run, issue or pull request it comes from when there is one.
   - **What changes**: what the reviewer will find in the diff, grouped by topic. Name the case ids (`@CAT-06`) when tests change.
   - **How it was checked**: the checks from steps 5 to 7 with their result. Then a line for what was not checked and why. Never claim a check that did not run.
9. Title: one line in the style of the history (`test:`, `fix:`, `chore:`, `ci:`, `docs:`), under 70 characters, in plain English.
10. Write only what the diff and the user's notes show. No guesses about intent and no marketing words.
11. End the description with "Description drafted with Claude Code." (section 11). Never add the generic "Generated with Claude Code" line.

## Publishing

12. Show the title and the full description to the user and wait for an explicit yes. Apply the changes they ask for.
13. After the yes: `git push -u origin <branch>`, then `gh pr create --base main --title ... --body-file <file>`, or `gh pr edit <number> --body-file <file>` for an open one. Write the body to a temporary file outside the repository.
14. Reply with the pull request URL.

## Never

- Force-push, rebase, merge the pull request, enable auto-merge or change repository settings. The user merges.
- Push to `main`, or open a pull request from `main`.
- Run git or gh commands other than the ones in these steps.
