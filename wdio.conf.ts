import fs from 'node:fs';
import path from 'node:path';
import allureReporter from '@wdio/allure-reporter';

export const config: WebdriverIO.Config = {
  // Where and how tests run
  runner: 'local',
  port: 4723,
  specs: ['./features/**/*.feature'],
  reporters: [
    ['spec', { showPreface: false }],
    [
      'allure',
      {
        outputDir: 'allure-results',
        useCucumberStepReporter: true,
        disableWebdriverStepsReporting: true,
      },
    ],
  ],
  maxInstances: 1,

  // Which device and app
  capabilities: [
    {
      platformName: 'Android',
      'appium:automationName': 'UiAutomator2',
      'appium:udid': 'emulator-5554',
      'appium:app': path.resolve('./apps/mda-2.3.0-27.apk'),
      'appium:appWaitActivity': 'com.saucelabs.mydemoapp.android.view.activities.*',
      'appium:autoGrantPermissions': true,
      'appium:newCommandTimeout': 240,
      'appium:noReset': false,
    },
  ],

  // Timeouts and logs
  logLevel: 'warn',
  waitforTimeout: 10000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,

  // Cucumber
  framework: 'cucumber',
  cucumberOpts: {
    require: ['./steps/**/*.ts', './support/**/*.ts'],
    timeout: 60000,
  },

  // Evidence: create the folders once, before any test runs
  onPrepare: () => {
    fs.rmSync('./allure-results', { recursive: true, force: true });
    fs.mkdirSync('./reports/screenshots', { recursive: true });
    fs.mkdirSync('./reports/logs', { recursive: true });
  },

  // Evidence: when a scenario fails, in a step or in a hook, save the screen and the Android log
  afterScenario: async (world, result) => {
    if (result.passed) return;

    const name = world.pickle.name.replace(/[^a-z0-9]+/gi, '-').slice(0, 100);
    await browser.saveScreenshot(`./reports/screenshots/${name}.png`);

    const logcat = await driver.getLogs('logcat');
    const logcatJson = JSON.stringify(logcat, null, 2);
    fs.writeFileSync(`./reports/logs/${name}-logcat.json`, logcatJson);
    await allureReporter.addAttachment('logcat', logcatJson, 'application/json');
  },

  // Appium starts and stops automatically, local only. Its log goes to reports/logs
  services: [['appium', { args: { address: '127.0.0.1' }, logPath: './reports/logs' }]],
};
