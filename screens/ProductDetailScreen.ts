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

  // content-desc "Increase item quantity" / "Decrease item quantity" are phrases for users
  get increaseQuantityButton() {
    return $('id=com.saucelabs.mydemoapp.android:id/plusIV');
  }

  get decreaseQuantityButton() {
    return $('id=com.saucelabs.mydemoapp.android:id/minusIV');
  }

  get quantity() {
    return $('id=com.saucelabs.mydemoapp.android:id/noTV');
  }

  // Number on the cart icon in the header; absent while the cart is empty
  get cartCount() {
    return $('id=com.saucelabs.mydemoapp.android:id/cartTV');
  }

  // The detail shows one product, so each star id matches one element
  ratingStar(star: number) {
    return $(`id=com.saucelabs.mydemoapp.android:id/start${star}IV`);
  }

  async itemsInCart() {
    return (await this.cartCount.isDisplayed()) ? Number(await this.cartCount.getText()) : 0;
  }

  async waitForScreen() {
    await this.addToCartButton.waitForDisplayed({ timeoutMsg: 'The product detail was not shown' });
  }

  async increaseQuantity(times = 1) {
    for (let tap = 0; tap < times; tap++) await this.increaseQuantityButton.click();
  }

  async decreaseQuantity(times = 1) {
    for (let tap = 0; tap < times; tap++) await this.decreaseQuantityButton.click();
  }

  async addToCart() {
    await this.addToCartButton.click();
  }

  async rate(stars: number) {
    await this.ratingStar(stars).click();
  }
}

export default new ProductDetailScreen();
