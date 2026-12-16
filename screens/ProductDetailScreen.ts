class ProductDetailScreen {
  // Same id as the catalog title; on this screen it holds the product name
  get productName() {
    return $('id=com.saucelabs.mydemoapp.android:id/productTV');
  }

  get productPrice() {
    return $('id=com.saucelabs.mydemoapp.android:id/priceTV');
  }

  get addToCartButton() {
    return $('id=com.saucelabs.mydemoapp.android:id/cartBt');
  }

  async waitForScreen() {
    await this.addToCartButton.waitForDisplayed();
  }
}

export default new ProductDetailScreen();
