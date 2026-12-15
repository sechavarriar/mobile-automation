import { Before } from '@wdio/cucumber-framework';

const APP_ID = 'com.saucelabs.mydemoapp.android';

Before(async () => {
  await driver.execute('mobile: clearApp', { appId: APP_ID });
  await driver.activateApp(APP_ID);
});