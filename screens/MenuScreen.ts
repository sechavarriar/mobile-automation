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

    async open() {
        await this.menuButton.waitForDisplayed();
        await this.menuButton.click();
    }

    async openLogin() {
        await this.open();
        await this.loginMenuItem.waitForDisplayed();
        await this.loginMenuItem.click();
    }

}

export default new MenuScreen();