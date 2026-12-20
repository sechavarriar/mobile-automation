import { Given, When, Then } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';
import CartScreen from '../screens/CartScreen.js';
import LoginScreen from '../screens/LoginScreen.js';
import OrderCompleteScreen from '../screens/OrderCompleteScreen.js';
import OrderReviewScreen from '../screens/OrderReviewScreen.js';
import PaymentScreen, { type PaymentField } from '../screens/PaymentScreen.js';
import ProductDetailScreen from '../screens/ProductDetailScreen.js';
import ShippingScreen, { type ShippingField } from '../screens/ShippingScreen.js';
import { billingAddress, card, shippingAddress } from '../support/checkout.js';

const SHIPPING_STEP = 'Enter a shipping address';
const PAYMENT_STEP = 'Enter a payment method';
const REVIEW_STEP = 'Review your order';

const textWith = (text: string) => expect.stringContaining(text);

async function expectOnReview(element: ChainablePromiseElement, text: string | ReturnType<typeof textWith>) {
  await OrderReviewScreen.scrollTo(element);
  await expect(element).toHaveText(text);
}

async function untickSameBillingAddress() {
  await expect(PaymentScreen.sameBillingAddressCheckbox).toHaveAttribute('checked', 'true');
  await PaymentScreen.useDifferentBillingAddress();
  await expect(PaymentScreen.sameBillingAddressCheckbox).toHaveAttribute('checked', 'false');
}

Given('I was asked to log in when I proceeded to checkout', async () => {
  await CartScreen.proceedToCheckout();
  await LoginScreen.waitForScreen();
});

Given('I have proceeded to checkout', async () => {
  await CartScreen.proceedToCheckout();
  await expect(ShippingScreen.subtitle).toHaveText(SHIPPING_STEP);
});

Given('I have gone back to the cart and started the checkout again', async () => {
  await CartScreen.open();
  await CartScreen.proceedToCheckout();
  await expect(ShippingScreen.subtitle).toHaveText(SHIPPING_STEP);
});

Given('I have entered my shipping address', async () => {
  await ShippingScreen.enterAddress(shippingAddress);
  await ShippingScreen.continueToPayment();
  await expect(PaymentScreen.subtitle).toHaveText(PAYMENT_STEP);
});

Given('I have filled in only the required shipping details', async () => {
  const { fullName, address1, city, zip, country } = shippingAddress;
  await ShippingScreen.enterAddress({ fullName, address1, city, zip, country });
});

Given('I have entered my card', async () => {
  await PaymentScreen.enterCard(card);
});

Given('I have entered my card without its number', async () => {
  const { holder, expiration, securityCode } = card;
  await PaymentScreen.enterCard({ holder, expiration, securityCode });
});

Given('I have entered a different billing address', async () => {
  await untickSameBillingAddress();
  await PaymentScreen.enterBillingAddress(billingAddress);
});

Given('I have asked for a different billing address without entering it', async () => {
  await untickSameBillingAddress();
});

Given('I have reviewed my order', async () => {
  await PaymentScreen.reviewOrder();
  await expect(OrderReviewScreen.subtitle).toHaveText(REVIEW_STEP);
});

Given('I have placed the order', async () => {
  await OrderReviewScreen.placeOrder();
  await expect(OrderCompleteScreen.title).toHaveText('Checkout Complete');
});

When('I proceed to checkout', async () => {
  await CartScreen.proceedToCheckout();
});

When('I continue to payment', async () => {
  await ShippingScreen.continueToPayment();
});

When('I review my order', async () => {
  await PaymentScreen.reviewOrder();
});

When('I place the order', async () => {
  await OrderReviewScreen.placeOrder();
});

When('I continue shopping', async () => {
  await OrderCompleteScreen.continueShopping();
});

Then('I should have to log in before entering a shipping address', async () => {
  await expect(LoginScreen.loginButton).toBeDisplayed();
  await expect(ShippingScreen.subtitle).not.toBeDisplayed();
});

Then('I should be asked to "Enter a shipping address"', async () => {
  await expect(ShippingScreen.subtitle).toBeDisplayed();
  await expect(ShippingScreen.subtitle).toHaveText(SHIPPING_STEP);
});

Then('I should be asked to "Enter a payment method"', async () => {
  await expect(PaymentScreen.subtitle).toBeDisplayed();
  await expect(PaymentScreen.subtitle).toHaveText(PAYMENT_STEP);
});

Then('I should see my order under {string}', async (subtitle: string) => {
  await expect(OrderReviewScreen.subtitle).toBeDisplayed();
  await expect(OrderReviewScreen.subtitle).toHaveText(subtitle);
});

Then('the order should hold {string} at {string}', async (name: string, price: string) => {
  await expect(OrderReviewScreen.productName).toHaveText(name);
  await expect(OrderReviewScreen.productPrice).toHaveText(price);
});

Then('the delivery should cost {string}', async (cost: string) => {
  await expectOnReview(OrderReviewScreen.deliveryCost, cost);
});

Then('the order total should be {string}', async (total: string) => {
  await expect(OrderReviewScreen.totalPrice).toHaveText(total);
});

Then('the order should be delivered to my shipping address', async () => {
  const { fullName, address1, city, state, zip, country } = shippingAddress;
  await expectOnReview(OrderReviewScreen.deliveryName, fullName);
  await expectOnReview(OrderReviewScreen.deliveryAddress, textWith(address1));
  await expectOnReview(OrderReviewScreen.deliveryCityAndState, textWith(city));
  await expectOnReview(OrderReviewScreen.deliveryCityAndState, textWith(state));
  await expectOnReview(OrderReviewScreen.deliveryCountryAndZip, textWith(country));
  await expectOnReview(OrderReviewScreen.deliveryCountryAndZip, textWith(zip));
});

Then('the delivery address should include its second line', async () => {
  await expectOnReview(OrderReviewScreen.deliveryName, shippingAddress.fullName);
  await expectOnReview(OrderReviewScreen.deliveryAddress, textWith(shippingAddress.address2));
});

// Only the end of the card number: it must still pass if the app starts hiding the other digits
Then('the order should be paid with my card', async () => {
  await expectOnReview(OrderReviewScreen.cardHolder, card.holder);
  await expectOnReview(OrderReviewScreen.cardNumber, expect.stringMatching(new RegExp(`${card.number.slice(-4)}$`)));
  await expectOnReview(OrderReviewScreen.cardExpiration, `Exp: ${card.expiration}`);
});

Then('I should see "Billing address is the same as shipping address"', async () => {
  await expectOnReview(OrderReviewScreen.sameBillingAddressMessage, 'Billing address is the same as shipping address');
});

Then('the order should be billed to my billing address', async () => {
  const { fullName, address1, address2, city, state, zip, country } = billingAddress;
  await expectOnReview(OrderReviewScreen.billingName, fullName);
  await expectOnReview(OrderReviewScreen.billingAddress, textWith(address1));
  await expectOnReview(OrderReviewScreen.billingAddress, textWith(address2));
  await expectOnReview(OrderReviewScreen.billingCityAndState, textWith(city));
  await expectOnReview(OrderReviewScreen.billingCityAndState, textWith(state));
  await expectOnReview(OrderReviewScreen.billingZipAndCountry, textWith(zip));
  await expectOnReview(OrderReviewScreen.billingZipAndCountry, textWith(country));
});

Then(
  'I should see the message {string} under my shipping {shippingField}',
  async (message: string, field: ShippingField) => {
    await expect(ShippingScreen.errorUnder(field)).toHaveText(message);
  },
);

// The text of these messages looks cut off in the app (OBS-15), so only their presence is checked
Then('I should see a message under my shipping {shippingField}', async (field: ShippingField) => {
  await expect(ShippingScreen.errorUnder(field)).toBeDisplayed();
});

Then(
  'I should see the message {string} under my payment {paymentField}',
  async (message: string, field: PaymentField) => {
    await expect(PaymentScreen.errorUnder(field)).toHaveText(message);
  },
);

// The unticked checkbox proves that the payment step is still open: otherwise this would pass if the app had closed
Then('I should still be entering a different billing address', async () => {
  await expect(PaymentScreen.sameBillingAddressCheckbox).toBeDisplayed();
  await expect(PaymentScreen.sameBillingAddressCheckbox).toHaveAttribute('checked', 'false');
  await expect(OrderReviewScreen.subtitle).not.toBeDisplayed();
});

Then('I should see the message {string} under my billing "Full Name"', async (message: string) => {
  await PaymentScreen.scrollToBillingNameError();
  await expect(PaymentScreen.billingNameError).toHaveText(message);
});

Then('I should see the confirmation {string} with the message {string}', async (title: string, message: string) => {
  await expect(OrderCompleteScreen.title).toBeDisplayed();
  await expect(OrderCompleteScreen.title).toHaveText(title);
  await expect(OrderCompleteScreen.message).toHaveText(message);
});

// The count is read on the catalog, before opening the cart
Then('my cart should be empty', async () => {
  await expect(ProductDetailScreen.cartCount).not.toBeDisplayed();
  await CartScreen.open();
  await expect(CartScreen.emptyCartTitle).toBeDisplayed();
  await expect(CartScreen.emptyCartTitle).toHaveText('No Items');
});
