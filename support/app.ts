export const APP_ID = 'com.saucelabs.mydemoapp.android';

const RUNNING_IN_BACKGROUND = 3;

export async function sendToBackgroundAndReturn() {
  await driver.execute('mobile: backgroundApp', { seconds: -1 });
  await driver.waitUntil(async () => (await driver.queryAppState(APP_ID)) === RUNNING_IN_BACKGROUND);
  await driver.activateApp(APP_ID);
}