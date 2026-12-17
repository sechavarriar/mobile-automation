class MenuScreen {
  get menuButton() {
    return $('id=com.saucelabs.mydemoapp.android:id/menuIV');
  }

  get loginMenuItem() {
    return $('~Login Menu Item');
  }

  get logoutMenuItem() {
    return $('~Logout Menu Item');
  }

  get logoutConfirmButton() {
    return $('id=android:id/button1');
  }

  async open() {
    await this.menuButton.waitForDisplayed({ timeoutMsg: 'The menu button was not shown' });
    await this.menuButton.click();
  }

  async openLogin() {
    await this.open();
    await this.loginMenuItem.waitForDisplayed({ timeoutMsg: 'The Log In option was not shown in the menu' });
    await this.loginMenuItem.click();
  }

  async logout() {
    await this.open();
    await this.logoutMenuItem.waitForDisplayed({ timeoutMsg: 'The Log Out option was not shown in the menu' });
    await this.logoutMenuItem.click();
    await this.logoutConfirmButton.waitForDisplayed({ timeoutMsg: 'The log out confirmation dialog was not shown' });
    await this.logoutConfirmButton.click();
  }
}

export default new MenuScreen();
