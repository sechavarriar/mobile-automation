import { Given, When, Then } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';
import ProductsScreen, { type SortOrder } from '../screens/ProductsScreen.js';
import ProductDetailScreen from '../screens/ProductDetailScreen.js';

Given('I have sorted the catalog by {sortOrder}', async (order: SortOrder) => {
  await ProductsScreen.sortBy(order);
});

// Waits for the expected product in that place before tapping, so the tap does not land on a card
// from before the re-sort, and checks that this product is the one that opened
Given('I am looking at the {ordinal} product, {string}', async (index: number, name: string) => {
  await expect(ProductsScreen.productName(index)).toHaveText(name);
  await ProductsScreen.openProduct(index);
  await ProductDetailScreen.waitForScreen();
  await expect(ProductDetailScreen.productName).toHaveText(name);
});

// The Before hook already launches the app; this step only confirms that the catalog is shown
When('I open the app', async () => {
  await ProductsScreen.waitForScreen();
});

When('I sort the catalog by {sortOrder}', async (order: SortOrder) => {
  await ProductsScreen.sortBy(order);
});

When('I open the {ordinal} product', async (index: number) => {
  await ProductsScreen.openProduct(index);
  await ProductDetailScreen.waitForScreen();
});

When('I rate the {ordinal} product with {int} stars', async (index: number, stars: number) => {
  await ProductsScreen.rateProduct(index, stars);
});

Then('the {ordinal} product should be {string}', async (index: number, name: string) => {
  await expect(ProductsScreen.productName(index)).toHaveText(name);
});

Then('the {ordinal} product should be {string} at {string}', async (index: number, name: string, price: string) => {
  await expect(ProductsScreen.productName(index)).toHaveText(name);
  await expect(ProductsScreen.productPrice(index)).toHaveText(price);
});

Then('the {ordinal} product should cost {string}', async (index: number, price: string) => {
  await expect(ProductsScreen.productPrice(index)).toHaveText(price);
});

Then('I should see the details of {string} at {string}', async (name: string, price: string) => {
  await expect(ProductDetailScreen.productName).toHaveText(name);
  await expect(ProductDetailScreen.productPrice).toHaveText(price);
  await expect(ProductsScreen.sortButton).not.toBeDisplayed();
});

Then('I should see the message {string} with a Continue button', async (message: string) => {
  await expect(ProductsScreen.reviewMessage).toHaveText(message);
  await expect(ProductsScreen.reviewContinueButton).toBeDisplayed();
});
