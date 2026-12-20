import { positionOf } from './productList.js';

export type SortOrder = 'Name - Ascending' | 'Name - Descending' | 'Price - Ascending' | 'Price - Descending';

// Resource ids of the options in the "Sort by:" dialog
const SORT_OPTION_IDS: Record<SortOrder, string> = {
  'Name - Ascending': 'nameAscCL',
  'Name - Descending': 'nameDesCL',
  'Price - Ascending': 'priceAscCL',
  'Price - Descending': 'priceDesCL',
};

class ProductsScreen {
  // productTV is also the product name on the product detail: the catalog is the one titled "Products"
  get productsTitle() {
    return $('id=com.saucelabs.mydemoapp.android:id/productTV');
  }

  get sortButton() {
    return $('id=com.saucelabs.mydemoapp.android:id/sortIV');
  }

  sortOption(order: SortOrder) {
    return $(`id=com.saucelabs.mydemoapp.android:id/${SORT_OPTION_IDS[order]}`);
  }

  // Every product card repeats the same ids; the index is the card's place in the catalog order
  // (exception in qa-rules.md §4). The card container has no resource-id, so name, price, image
  // and stars come from separate lists: the indexes only line up with the list scrolled to the top,
  // where every scenario starts.
  productName(index: number) {
    return $$('id=com.saucelabs.mydemoapp.android:id/titleTV')[index];
  }

  productPrice(index: number) {
    return $$('id=com.saucelabs.mydemoapp.android:id/priceTV')[index];
  }

  productImage(index: number) {
    return $$('id=com.saucelabs.mydemoapp.android:id/productIV')[index];
  }

  ratingStar(productIndex: number, star: number) {
    return $$(`id=com.saucelabs.mydemoapp.android:id/start${star}IV`)[productIndex];
  }

  // The review dialog reuses the id of the "Sort by:" label; both are never on screen together
  get reviewMessage() {
    return $('id=com.saucelabs.mydemoapp.android:id/sortTV');
  }

  get reviewContinueButton() {
    return $('id=com.saucelabs.mydemoapp.android:id/closeBt');
  }

  async waitForScreen() {
    await this.productsTitle.waitForDisplayed({ timeoutMsg: 'The product catalog was not shown' });
    await browser.waitUntil(async () => (await this.productsTitle.getText()) === 'Products', {
      timeoutMsg: 'The product catalog title "Products" was not shown',
    });
  }

  async sortBy(order: SortOrder) {
    await this.sortButton.click();
    await this.sortOption(order).waitForDisplayed({ timeoutMsg: `The sort option "${order}" was not shown` });
    await this.sortOption(order).click();
    // Wait for the dialog to close, so the next tap reaches the catalog and not the closing dialog
    await this.sortOption(order).waitForDisplayed({ reverse: true, timeoutMsg: 'The sort dialog did not close' });
  }

  async openProduct(index: number) {
    await this.productImage(index).click();
  }

  // Only for products shown without scrolling
  async openProductNamed(name: string) {
    await this.openProduct(await positionOf(name, `"${name}" was not shown in the catalog`));
  }

  async rateProduct(index: number, stars: number) {
    await this.ratingStar(index, stars).click();
  }
}

export default new ProductsScreen();
