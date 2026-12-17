// Writes the test results of a run as Markdown: to the GitHub Actions run summary in CI, to the terminal locally.
import fs from 'node:fs';
import path from 'node:path';

type Status = 'passed' | 'failed' | 'broken' | 'skipped' | 'unknown';

interface AllureResult {
  name: string;
  status: Status;
}

const RESULTS_DIR = 'allure-results';
const COLUMNS: Status[] = ['passed', 'failed', 'broken', 'skipped'];

function readResults(): AllureResult[] {
  if (!fs.existsSync(RESULTS_DIR)) return [];
  return fs
    .readdirSync(RESULTS_DIR)
    .filter((file) => file.endsWith('-result.json'))
    .map((file) => JSON.parse(fs.readFileSync(path.join(RESULTS_DIR, file), 'utf-8')) as AllureResult);
}

function reportLine(): string {
  const { GITHUB_REF, GITHUB_REPOSITORY, GITHUB_SERVER_URL, GITHUB_RUN_ID } = process.env;
  if (!GITHUB_REPOSITORY) return 'Report: run `npm run report` to open it.';
  if (GITHUB_REF === 'refs/heads/main') {
    const [owner, repo] = GITHUB_REPOSITORY.split('/');
    return `Report: [GitHub Pages](https://${owner}.github.io/${repo}/), once the \`publish-report\` job finishes.`;
  }
  return `Report: the \`allure-report\` artifact of [this run](${GITHUB_SERVER_URL}/${GITHUB_REPOSITORY}/actions/runs/${GITHUB_RUN_ID}).`;
}

const results = readResults();
const lines = ['## Test results', ''];

if (process.env.TAGS) lines.push(`Tags: \`${process.env.TAGS}\``, '');

if (results.length === 0) {
  lines.push('No test results: the run stopped before the tests ran.');
} else {
  const count = (status: Status) => results.filter((result) => result.status === status).length;
  lines.push('| Passed | Failed | Broken | Skipped |', '|---|---|---|---|');
  lines.push(`| ${COLUMNS.map(count).join(' | ')} |`);

  const notPassed = results.filter((result) => result.status === 'failed' || result.status === 'broken');
  if (notPassed.length > 0) {
    lines.push('', '**Scenarios that did not pass:**');
    notPassed.forEach((result) => lines.push(`- ${result.name} (${result.status})`));
  }
}

lines.push('', reportLine(), '');

const summary = lines.join('\n');
const target = process.env.GITHUB_STEP_SUMMARY;
if (target) {
  fs.appendFileSync(target, summary);
} else {
  process.stdout.write(summary);
}
