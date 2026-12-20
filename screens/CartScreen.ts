import { listedNames, positionOf, productNames } from './productList.js';

class CartScreen {
  // In the header of every screen; content-desc "View cart" is a phrase for users
  get cartButton() {
    return $('id=com.saucelabs.mydemoapp.android:id/cartRL');
  }

  // productTV is also the catalog title and the product name on the detail: the cart is the one titled "My Cart"
  get title() {
    return $('id=com.saucelabs.mydemoapp.android:id/productTV');
  }

  // Replaces the title and the product list when the cart is empty
  get emptyCartTitle() {
    return $('id=com.saucelabs.mydemoapp.android:id/noItemTitleTV');
  }

  get goShoppingButton() {
    return $('id=com.saucelabs.mydemoapp.android:id/shoppingBt');
  }

  get totalItems() {
    return $('id=com.saucelabs.mydemoapp.android:id/itemsTV');
  }

  get totalPrice() {
    return $('id=com.saucelabs.mydemoapp.android:id/totalPriceTV');
  }

  // Same id as the Add to cart button on the product detail
  get checkoutButton() {
    return $('id=com.saucelabs.mydemoapp.android:id/cartBt');
  }

  get productNames() {
    return productNames();
  }

  async listedNames() {
    return listedNames();
  }

  async priceOf(name: string) {
    return $$('id=com.saucelabs.mydemoapp.android:id/priceTV')[await this.positionOf(name)];
  }

  async quantityOf(name: string) {
    return $$('id=com.saucelabs.mydemoapp.android:id/noTV')[await this.positionOf(name)];
  }

  async open() {
    await this.cartButton.waitForDisplayed({ timeoutMsg: 'The cart button was not shown' });
    await this.cartButton.click();
    await browser.waitUntil(async () => (await this.emptyCartTitle.isDisplayed()) || (await this.isListShown()), {
      timeoutMsg: 'The cart was not shown',
    });
  }

  async increaseQuantityOf(name: string) {
    await $$('id=com.saucelabs.mydemoapp.android:id/plusIV')[await this.positionOf(name)].click();
  }

  async decreaseQuantityOf(name: string) {
    await $$('id=com.saucelabs.mydemoapp.android:id/minusIV')[await this.positionOf(name)].click();
  }

  async remove(name: string) {
    await $$('id=com.saucelabs.mydemoapp.android:id/removeBt')[await this.positionOf(name)].click();
  }

  async goShopping() {
    await this.goShoppingButton.click();
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }

  private async isListShown() {
    return (await this.title.isDisplayed()) && (await this.title.getText()) === 'My Cart';
  }

  private async positionOf(name: string) {
    return positionOf(name, `"${name}" was not in the cart`);
  }
}

export default new CartScreen();
