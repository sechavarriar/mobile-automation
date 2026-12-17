export type LoginField = 'username' | 'password';

class LoginScreen {
  get title() {
    return $('id=com.saucelabs.mydemoapp.android:id/loginTV');
  }

  get usernameField() {
    return $('id=com.saucelabs.mydemoapp.android:id/nameET');
  }

  get passwordField() {
    return $('id=com.saucelabs.mydemoapp.android:id/passwordET');
  }

  get loginButton() {
    return $('id=com.saucelabs.mydemoapp.android:id/loginBtn');
  }

  get usernameError() {
    return $('id=com.saucelabs.mydemoapp.android:id/nameErrorTV');
  }

  get passwordError() {
    return $('id=com.saucelabs.mydemoapp.android:id/passwordErrorTV');
  }

  errorUnder(field: LoginField) {
    return field === 'username' ? this.usernameError : this.passwordError;
  }

  listedUsername(position: number) {
    return $(`id=com.saucelabs.mydemoapp.android:id/username${position}TV`);
  }

  async waitForScreen() {
    await this.usernameField.waitForDisplayed({ timeoutMsg: 'The login screen was not shown' });
  }

  async enterUsername(username: string) {
    await this.usernameField.setValue(username);
  }

  async enterPassword(password: string) {
    await this.passwordField.setValue(password);
  }

  async focusPasswordField() {
    await this.passwordField.click();
  }

  async submit() {
    await this.loginButton.click();
  }

  async login(username: string, password: string) {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.submit();
  }

  async pickListedUser(position: number) {
    await this.listedUsername(position).click();
  }
}

export default new LoginScreen();
