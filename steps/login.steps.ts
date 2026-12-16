import { Given, When, Then } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';
import MenuScreen from '../screens/MenuScreen.js';
import LoginScreen from '../screens/LoginScreen.js';
import ProductsScreen from '../screens/ProductsScreen.js';
import { users, type UserType } from '../support/users.js';
import { sendToBackgroundAndReturn } from '../support/app.js';

Given('I am on the login screen', async () => {
  await MenuScreen.openLogin();
  await LoginScreen.waitForScreen();
});

When(/^I log in as a (standard|locked out) user$/, async (userType: UserType) => {
  const { username, password } = users[userType];
  await LoginScreen.login(username, password);
});

When('I try to log in without entering anything', async () => {
  await LoginScreen.submit();
});

When(/^I try to log in as a (standard|locked out) user without a password$/, async (userType: UserType) => {
  await LoginScreen.enterUsername(users[userType].username);
  await LoginScreen.submit();
});

When(/^I type the (standard|locked out) user's username$/, async (userType: UserType) => {
  await LoginScreen.enterUsername(users[userType].username);
});

When(/^I type the (standard|locked out) user's password$/, async (userType: UserType) => {
  await LoginScreen.enterPassword(users[userType].password);
});

When(/^I pick the (standard|locked out) user from the list of usernames$/, async (userType: UserType) => {
  await LoginScreen.pickListedUser(users[userType].listPosition);
});

When('I tap Login', async () => {
  await LoginScreen.submit();
});

When('I log out', async () => {
  await MenuScreen.logout();
});

When('I go back', async () => {
  await driver.back();
});

When('I leave the app and come back', async () => {
  await sendToBackgroundAndReturn();
});

Then('I should see the product catalog', async () => {
  await expect(ProductsScreen.productsTitle).toBeDisplayed();
  await expect(ProductsScreen.productsTitle).toHaveText('Products');
});

Then('I should see the login screen', async () => {
  await expect(LoginScreen.title).toBeDisplayed();
  await expect(LoginScreen.title).toHaveText('Login');
});

Then('I should be logged in', async () => {
  await MenuScreen.open();
  await expect(MenuScreen.logoutMenuItem).toBeDisplayed();
});

Then('I should not be logged in', async () => {
  await MenuScreen.open();
  await expect(MenuScreen.loginMenuItem).toBeDisplayed();
  await expect(MenuScreen.logoutMenuItem).not.toBeDisplayed();
});

Then('I should see the message {string}', async (message: string) => {
  await expect(LoginScreen.passwordError).toBeDisplayed();
  await expect(LoginScreen.passwordError).toHaveText(message);
});

Then('I should see the message {string} under the username', async (message: string) => {
  await expect(LoginScreen.usernameError).toBeDisplayed();
  await expect(LoginScreen.usernameError).toHaveText(message);
});

Then(/^the username field should show the (standard|locked out) user's username$/, async (userType: UserType) => {
  await expect(LoginScreen.usernameField).toHaveText(users[userType].username);
});

Then('the password field should be filled in', async () => {
  await expect(LoginScreen.passwordField).not.toHaveText('');
});

Then(/^the (standard|locked out) user's password should be hidden$/, async (userType: UserType) => {
  await expect(LoginScreen.passwordField).toHaveAttribute('password', 'true');
  await expect(LoginScreen.passwordField).not.toHaveText(users[userType].password);
});

Then('I should not see the login form again', async () => {
  await expect(LoginScreen.usernameField).not.toBeDisplayed();
  await expect(LoginScreen.loginButton).not.toBeDisplayed();
});