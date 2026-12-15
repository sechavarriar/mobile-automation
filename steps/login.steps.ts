import { Given, When, Then } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';
import MenuScreen from '../screens/MenuScreen.js';
import LoginScreen from '../screens/LoginScreen.js';
import ProductsScreen from '../screens/ProductsScreen.js';
import { users, type UserType } from '../support/users.js';

Given('I am on the login screen', async () => {
  await MenuScreen.openLogin();
});

When(/^I log in as a (standard|locked out) user$/, async (userType: UserType) => {
  const { username, password } = users[userType];
  await LoginScreen.login(username, password);
});

Then('I should see the product catalog', async () => {
  await expect(ProductsScreen.productsTitle).toBeDisplayed();
  await expect(ProductsScreen.productsTitle).toHaveText('Products');
});

Then('I should be logged in', async () => {
  await MenuScreen.open();
  await expect(MenuScreen.logoutMenuItem).toBeDisplayed();
});

Then('I should not be logged in', async () => {
  await MenuScreen.open();
  await expect(MenuScreen.loginMenuItem).toBeDisplayed();
});

Then('I should see the message {string}', async (message: string) => {
  await expect(LoginScreen.passwordError).toBeDisplayed();
  await expect(LoginScreen.passwordError).toHaveText(message);
});
