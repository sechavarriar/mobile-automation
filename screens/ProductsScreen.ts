class ProductsScreen {

  get productsTitle() {
    return $('id=com.saucelabs.mydemoapp.android:id/productTV');
  }

  async waitForScreen() {
    await this.productsTitle.waitForDisplayed();
  }
}

export default new ProductsScreen();