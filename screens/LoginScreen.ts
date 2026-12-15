class LoginScreen {
    
  get usernameField() {
    return $('id=com.saucelabs.mydemoapp.android:id/nameET');
  }

  get passwordField() {
    return $('id=com.saucelabs.mydemoapp.android:id/passwordET');
  }

  get loginButton() {
    return $('id=com.saucelabs.mydemoapp.android:id/loginBtn');
  }

  get passwordError() {
    return $('id=com.saucelabs.mydemoapp.android:id/passwordErrorTV');
  }


  async login(username: string, password: string) {
    await this.usernameField.waitForDisplayed();
    await this.usernameField.setValue(username);
    await this.passwordField.setValue(password);
    await this.loginButton.click();
  }
}

export default new LoginScreen();