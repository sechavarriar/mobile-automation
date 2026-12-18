import { Given, When, Then } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';
import ProductDetailScreen from '../screens/ProductDetailScreen.js';

// The quantity starts at 1 on arrival
const QUANTITY_ON_ARRIVAL = 1;

Given('the quantity is {int}', async (quantity: number) => {
  await expect(ProductDetailScreen.quantity).toHaveText(String(quantity));
});

Given('I have raised the quantity to {int}', async (quantity: number) => {
  await expect(ProductDetailScreen.quantity).toHaveText(String(QUANTITY_ON_ARRIVAL));
  await ProductDetailScreen.increaseQuantity(quantity - QUANTITY_ON_ARRIVAL);
  await expect(ProductDetailScreen.quantity).toHaveText(String(quantity));
});

Given('I have lowered the quantity to 0', async () => {
  await expect(ProductDetailScreen.quantity).toHaveText(String(QUANTITY_ON_ARRIVAL));
  await ProductDetailScreen.decreaseQuantity(QUANTITY_ON_ARRIVAL);
  await expect(ProductDetailScreen.quantity).toHaveText('0');
  await expect(ProductDetailScreen.addToCartButton).toBeDisabled();
});

Given('I have added the product to the cart once', async () => {
  await ProductDetailScreen.addToCart();
  await expect(ProductDetailScreen.cartCount).toHaveText('1');
});

When('I add the product to the cart', async () => {
  await ProductDetailScreen.addToCart();
});

When('I increase the quantity', async () => {
  await ProductDetailScreen.increaseQuantity();
});

When('I decrease the quantity', async () => {
  await ProductDetailScreen.decreaseQuantity();
});

When('I rate the product with {int} stars', async (stars: number) => {
  await ProductDetailScreen.rate(stars);
});

Then('the cart should show {int} item(s)', async (count: number) => {
  await expect(ProductDetailScreen.cartCount).toHaveText(String(count));
});

Then('the quantity should be {int}', async (quantity: number) => {
  await expect(ProductDetailScreen.quantity).toHaveText(String(quantity));
});

Then('the "Add to cart" button should be disabled', async () => {
  await expect(ProductDetailScreen.addToCartButton).toBeDisabled();
});

Then('the "Add to cart" button should be enabled', async () => {
  await expect(ProductDetailScreen.addToCartButton).toBeEnabled();
});

// productTV is also the catalog title: the product name proves that this is still the detail
Then('I should still be looking at {string}', async (name: string) => {
  await expect(ProductDetailScreen.productName).toBeDisplayed();
  await expect(ProductDetailScreen.productName).toHaveText(name);
});
