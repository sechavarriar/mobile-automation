import { Before } from '@wdio/cucumber-framework';
import ProductsScreen from '../screens/ProductsScreen.js';
import { APP_ID, NOT_RUNNING_STATE, appState } from './app.js';

// Opening the app right after its data is cleared is slower than any screen change, above all on the CI emulator
const APP_START_TIMEOUT = 30000;

// clearApp returns before Android has finished the cleanup, and the rest of it can close the app that was just opened.
// When that happens, open the app again instead of waiting for Android to restart it.
async function openAppOnCatalog() {
  await driver.activateApp(APP_ID);
  await driver.waitUntil(
    async () => {
      if ((await appState()) === NOT_RUNNING_STATE) await driver.activateApp(APP_ID);
      return ProductsScreen.productsTitle.isDisplayed();
    },
    { timeout: APP_START_TIMEOUT, interval: 1000, timeoutMsg: 'The product catalog was not shown' },
  );
  await ProductsScreen.waitForScreen();
}

Before(async () => {
  try {
    await driver.execute('mobile: clearApp', { appId: APP_ID });
    await openAppOnCatalog();
  } catch (error) {
    throw new Error(`Before hook: the app could not be reset to the catalog. ${(error as Error).message}`, {
      cause: error,
    });
  }
});
