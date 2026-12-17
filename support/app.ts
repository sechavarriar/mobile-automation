export const APP_ID = 'com.saucelabs.mydemoapp.android';

// queryAppState: 1 = not running, 2 = running in background (suspended), 3 = running in background, 4 = running in foreground
export const NOT_RUNNING_STATE = 1;
export const BACKGROUND_STATES: readonly number[] = [2, 3];
export const FOREGROUND_STATE = 4;

export async function appState() {
  return driver.queryAppState(APP_ID);
}

async function waitUntilInBackground() {
  await driver.waitUntil(async () => BACKGROUND_STATES.includes(await appState()), {
    timeoutMsg: 'The app did not move to the background',
  });
}

export async function sendToBackgroundAndReturn() {
  await driver.execute('mobile: backgroundApp', { seconds: -1 });
  await waitUntilInBackground();
  await driver.activateApp(APP_ID);
}
