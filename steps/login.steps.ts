import { Given, When, Then } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';
import MenuScreen from '../screens/MenuScreen.js';
import LoginScreen, { type LoginField } from '../screens/LoginScreen.js';
import ProductsScreen from '../screens/ProductsScreen.js';
import { users, type UserType } from '../support/users.js';
import { BACKGROUND_STATES, FOREGROUND_STATE, appState, sendToBackgroundAndReturn } from '../support/app.js';

const textOfLength = (length: number) => expect.stringMatching(new RegExp(`^.{${length}}$`));

Given('I am on the login screen', async () => {
  await MenuScreen.openLogin();
  await LoginScreen.waitForScreen();
});

Given('I am logged in as a {persona} user', async (userType: UserType) => {
  const { username, password } = users[userType];
  await LoginScreen.login(username, password);
  await ProductsScreen.waitForScreen();
});

Given('I was refused as a {persona} user with the message {string}', async (userType: UserType, message: string) => {
  const { username, password } = users[userType];
  await LoginScreen.login(username, password);
  await expect(LoginScreen.passwordError).toHaveText(message);
});

Given("I have typed the {persona} user's username", async (userType: UserType) => {
  await LoginScreen.enterUsername(users[userType].username);
});

Given("I have typed the {persona} user's username and password with the keyboard open", async (userType: UserType) => {
  const { username, password } = users[userType];
  await LoginScreen.enterUsername(username);
  await LoginScreen.enterPassword(password);
  await LoginScreen.focusPasswordField();
  await driver.waitUntil(() => driver.isKeyboardShown(), {
    timeoutMsg: 'The keyboard was not shown',
  });
});

When('I log in as a {persona} user', async (userType: UserType) => {
  const { username, password } = users[userType];
  await LoginScreen.login(username, password);
});

When('I try to log in without entering anything', async () => {
  await LoginScreen.submit();
});

When('I try to log in as a {persona} user without a password', async (userType: UserType) => {
  await LoginScreen.enterUsername(users[userType].username);
  await LoginScreen.submit();
});

When("I type the {persona} user's password", async (userType: UserType) => {
  await LoginScreen.enterPassword(users[userType].password);
});

When('I pick the {persona} user from the list of usernames', async (userType: UserType) => {
  await LoginScreen.pickListedUser(users[userType].listPosition);
});

When('I tap Login', async () => {
  await LoginScreen.submit();
});

When('I log out', async () => {
  await MenuScreen.logout();
});

When("I press the phone's Back button", async () => {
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

Then('I should see the message {string} under the {loginField}', async (message: string, field: LoginField) => {
  await expect(LoginScreen.errorUnder(field)).toBeDisplayed();
  await expect(LoginScreen.errorUnder(field)).toHaveText(message);
});

Then("the username field should show the {persona} user's username", async (userType: UserType) => {
  await expect(LoginScreen.usernameField).toHaveText(users[userType].username);
});

Then("the {persona} user's username and password should be filled in", async (userType: UserType) => {
  const { username, password } = users[userType];
  await expect(LoginScreen.usernameField).toHaveText(username);
  await expect(LoginScreen.passwordField).toHaveText(textOfLength(password.length));
});

Then("the {persona} user's password should be hidden", async (userType: UserType) => {
  const { password } = users[userType];
  await expect(LoginScreen.passwordField).toHaveAttribute('password', 'true');
  await expect(LoginScreen.passwordField).toHaveText(textOfLength(password.length));
  await expect(LoginScreen.passwordField).not.toHaveText(password);
});

Then('the app should move to the background', async () => {
  await driver.waitUntil(async () => (await appState()) !== FOREGROUND_STATE, {
    timeoutMsg: 'The app stayed in the foreground',
  });
  expect(BACKGROUND_STATES).toContain(await appState());
});
