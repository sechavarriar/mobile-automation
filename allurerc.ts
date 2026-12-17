import type { AllureConfig } from 'allure';

// Only the nightly regression, or a local run, adds a line to the history. Merges and pull requests run a smaller
// suite, and a report where a test did not run cuts that test's history short, so flaky detection would miss it.
const event = process.env.GITHUB_EVENT_NAME;
const appendHistory = event === undefined || event === 'schedule';

// Every report reads the history file to show trends and flaky tests.
// The CI downloads the file from GitHub Pages before it builds the report and publishes it again with the report.
export default {
  historyPath: './history/history.jsonl',
  historyLimit: 50,
  appendHistory,
} satisfies AllureConfig;
