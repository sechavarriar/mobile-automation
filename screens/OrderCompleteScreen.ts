class OrderCompleteScreen {
  get title() {
    return $('id=com.saucelabs.mydemoapp.android:id/completeTV');
  }

  get message() {
    return $('id=com.saucelabs.mydemoapp.android:id/thankYouTV');
  }

  // The id is spelled "shooping" in the app
  get continueShoppingButton() {
    return $('id=com.saucelabs.mydemoapp.android:id/shoopingBt');
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }
}

export default new OrderCompleteScreen();
