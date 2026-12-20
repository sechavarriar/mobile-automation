export const APP_ID = 'com.saucelabs.mydemoapp.android';

// queryAppState: 1 = not running, 2 = running in background (suspended), 3 = running in background, 4 = running in foreground
export const NOT_RUNNING_STATE = 1;
export const BACKGROUND_STATES: readonly number[] = [2, 3];
export const FOREGROUND_STATE = 4;

export async function appState() {
  return driver.queryAppState(APP_ID);
}

const MAIN_ACTIVITY = '.view.activities.MainActivity';
const START_ATTEMPTS = 2;
// Opening the app right after its data is cleared is slower than any screen change, above all on the CI emulator
const START_TIMEOUT = 20000;

// The app is past its loading screen when Android reports the main activity as the active one. This asks Android, not the
// app: while the app is frozen, looking for an element blocks for about 40 seconds (10 per try, and WebdriverIO retries it).
async function hasStarted() {
  if ((await appState()) === NOT_RUNNING_STATE) {
    await driver.activateApp(APP_ID);
    return false;
  }
  return (await driver.getCurrentActivity()) === MAIN_ACTIVITY;
}

// After clearApp, the rest of the cleanup can close the app that was just opened, or leave it frozen on its loading screen.
// A closed app is opened again at once; a frozen one is closed and opened again, with a warning in the run's log.
export async function startApp() {
  for (let attempt = 1; attempt <= START_ATTEMPTS; attempt++) {
    await driver.activateApp(APP_ID);
    const started = await driver
      .waitUntil(hasStarted, { timeout: START_TIMEOUT, interval: 500 })
      .catch((error: unknown) => {
        console.warn(`The app did not start (attempt ${attempt} of ${START_ATTEMPTS}): ${String(error)}`);
        return false;
      });
    if (started) return;
    await driver.terminateApp(APP_ID);
  }
  throw new Error('The app did not get past its loading screen');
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
