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
        await this.menuButton.waitForDisplayed();
        await this.menuButton.click();
    }

    async openLogin() {
        await this.open();
        await this.loginMenuItem.waitForDisplayed();
        await this.loginMenuItem.click();
    }

    async logout() {
        await this.open();
        await this.logoutMenuItem.waitForDisplayed();
        await this.logoutMenuItem.click();
        await this.logoutConfirmButton.waitForDisplayed();
        await this.logoutConfirmButton.click();
    }

}

export default new MenuScreen();