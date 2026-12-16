import path from 'node:path';

export const config: WebdriverIO.Config = {
  // Where and how tests run
  runner: 'local',
  port: 4723,
  specs: ['./features/**/*.feature'],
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
  logLevel: 'info',
  waitforTimeout: 10000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,

  // Appium starts and stops automatically, local only
  services: [['appium', { args: { address: '127.0.0.1' } }]],

  // Cucumber
  framework: 'cucumber',
  reporters: ['spec'],
  cucumberOpts: {
    require: ['./steps/**/*.ts', './support/**/*.ts'],
    timeout: 60000,
  },
};