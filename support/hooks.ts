import { Before } from '@wdio/cucumber-framework';
import ProductsScreen from '../screens/ProductsScreen.js';
import { APP_ID } from './app.js';

Before(async () => {
  try {
    await driver.execute('mobile: clearApp', { appId: APP_ID });
    await driver.activateApp(APP_ID);
    await ProductsScreen.waitForScreen();
  } catch (error) {
    throw new Error(`Before hook: the app could not be reset to the catalog. ${(error as Error).message}`, {
      cause: error,
    });
  }
});
