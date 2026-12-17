import type { AllureConfig } from 'allure';

// Every report adds one line to the history file, so the report can show trends and flaky tests.
// The CI downloads the file from GitHub Pages before it builds the report and publishes it again with the report.
export default {
  historyPath: './history/history.jsonl',
  historyLimit: 50,
} satisfies AllureConfig;
