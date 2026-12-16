import { Before } from '@wdio/cucumber-framework';
import { APP_ID } from './app.js';

Before(async () => {
  await driver.execute('mobile: clearApp', { appId: APP_ID });
  await driver.activateApp(APP_ID);
});