import { Given, When, Then } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';
import CartScreen from '../screens/CartScreen.js';
import ProductDetailScreen from '../screens/ProductDetailScreen.js';
import ProductsScreen from '../screens/ProductsScreen.js';

async function openProduct(name: string) {
  await ProductsScreen.openProductNamed(name);
  await ProductDetailScreen.waitForScreen();
  await expect(ProductDetailScreen.productName).toHaveText(name);
}

// Waits for the number of products first, so the list is not read before a removal is finished
async function expectOnlyProducts(names: string[]) {
  await expect(CartScreen.title).toBeDisplayed();
  await expect(CartScreen.title).toHaveText('My Cart');
  await expect(CartScreen.productNames).toBeElementsArrayOfSize(names.length);
  expect((await CartScreen.listedNames()).sort()).toEqual([...names].sort());
}

async function expectInCart(quantity: number, name: string) {
  await expectOnlyProducts([name]);
  await expect(await CartScreen.quantityOf(name)).toHaveText(String(quantity));
}

Given('I am looking at {string}', async (name: string) => {
  await openProduct(name);
});

// Adds the product from the catalog and returns to it, ready to add another one
Given('I have added {string} to the cart', async (name: string) => {
  await openProduct(name);
  const itemsBefore = await ProductDetailScreen.itemsInCart();
  await ProductDetailScreen.addToCart();
  await expect(ProductDetailScreen.cartCount).toHaveText(String(itemsBefore + 1));
  await driver.back();
  await ProductsScreen.waitForScreen();
});

Given('my cart holds {int} {string} for a total of {string}', async (quantity: number, name: string, total: string) => {
  await openProduct(name);
  await ProductDetailScreen.increaseQuantity(quantity - 1);
  await expect(ProductDetailScreen.quantity).toHaveText(String(quantity));
  await ProductDetailScreen.addToCart();
  await expect(ProductDetailScreen.cartCount).toHaveText(String(quantity));
  await CartScreen.open();
  await expectInCart(quantity, name);
  await expect(CartScreen.totalPrice).toHaveText(total);
});

Given('I am looking at my cart with {string} and {string}', async (first: string, second: string) => {
  await CartScreen.open();
  await expectOnlyProducts([first, second]);
});

Given('I am looking at my empty cart', async () => {
  await CartScreen.open();
  await expect(CartScreen.emptyCartTitle).toBeDisplayed();
  await expect(CartScreen.emptyCartTitle).toHaveText('No Items');
});

When('I open the cart', async () => {
  await CartScreen.open();
});

When('I add the product and open the cart', async () => {
  await ProductDetailScreen.addToCart();
  await CartScreen.open();
});

When('I increase the quantity of {string} in the cart', async (name: string) => {
  await CartScreen.increaseQuantityOf(name);
});

When('I decrease the quantity of {string} in the cart', async (name: string) => {
  await CartScreen.decreaseQuantityOf(name);
});

When('I remove {string} from the cart', async (name: string) => {
  await CartScreen.remove(name);
});

When('I tap Go Shopping', async () => {
  await CartScreen.goShopping();
});

Then('the cart should hold {int} {string}', async (quantity: number, name: string) => {
  await expectInCart(quantity, name);
});

Then('the cart should hold {int} {string} at {string}', async (quantity: number, name: string, price: string) => {
  await expectInCart(quantity, name);
  await expect(await CartScreen.priceOf(name)).toHaveText(price);
});

// Waits for the catalog that follows the login, then opens the cart
Then('my cart should still hold {int} {string}', async (quantity: number, name: string) => {
  await ProductsScreen.waitForScreen();
  await CartScreen.open();
  await expectInCart(quantity, name);
});

Then('the cart should list only {string}', async (name: string) => {
  await expectOnlyProducts([name]);
});

Then('the cart should list only {string} and {string}', async (first: string, second: string) => {
  await expectOnlyProducts([first, second]);
});

Then('the total price should be {string}', async (price: string) => {
  await expect(CartScreen.totalPrice).toHaveText(price);
});

Then('the total should be {string} for {string}', async (items: string, price: string) => {
  await expect(CartScreen.totalItems).toHaveText(items);
  await expect(CartScreen.totalPrice).toHaveText(price);
});

Then('I should see the empty cart with the title {string}', async (title: string) => {
  await expect(CartScreen.emptyCartTitle).toBeDisplayed();
  await expect(CartScreen.emptyCartTitle).toHaveText(title);
});

// Both steps also check that the empty cart is shown: otherwise they would pass if the app had closed
Then('{string} should not be in the cart', async (name: string) => {
  await expect(CartScreen.emptyCartTitle).toBeDisplayed();
  expect(await CartScreen.listedNames()).not.toContain(name);
});

Then('the cart should show no item count', async () => {
  await expect(CartScreen.emptyCartTitle).toBeDisplayed();
  await expect(ProductDetailScreen.cartCount).not.toBeDisplayed();
});
