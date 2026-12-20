import { scrollTo } from './addressForm.js';

// Payment, billing address and delivery cost are below the visible area: the steps scroll to them first
class OrderReviewScreen {
  // Same id as the subtitle of the shipping step: the review is the one with "Review your order"
  get subtitle() {
    return $('id=com.saucelabs.mydemoapp.android:id/enterShippingAddressTV');
  }

  // The order holds one product in these scenarios, so each id matches one element
  get productName() {
    return $('id=com.saucelabs.mydemoapp.android:id/titleTV');
  }

  get productPrice() {
    return $('id=com.saucelabs.mydemoapp.android:id/priceTV');
  }

  get deliveryName() {
    return $('id=com.saucelabs.mydemoapp.android:id/fullNameTV');
  }

  get deliveryAddress() {
    return $('id=com.saucelabs.mydemoapp.android:id/addressTV');
  }

  get deliveryCityAndState() {
    return $('id=com.saucelabs.mydemoapp.android:id/cityTV');
  }

  get deliveryCountryAndZip() {
    return $('id=com.saucelabs.mydemoapp.android:id/countryTV');
  }

  get cardHolder() {
    return $('id=com.saucelabs.mydemoapp.android:id/cardHolderTV');
  }

  get cardNumber() {
    return $('id=com.saucelabs.mydemoapp.android:id/cardNumberTV');
  }

  get cardExpiration() {
    return $('id=com.saucelabs.mydemoapp.android:id/expirationDateTV');
  }

  // Shown only when the billing address is the same as the shipping address
  get sameBillingAddressMessage() {
    return $('id=com.saucelabs.mydemoapp.android:id/billingAddressTV');
  }

  // The four below are shown only when the billing address is different
  get billingName() {
    return $('id=com.saucelabs.mydemoapp.android:id/billFullnameTV');
  }

  get billingAddress() {
    return $('id=com.saucelabs.mydemoapp.android:id/billaddressTV');
  }

  get billingCityAndState() {
    return $('id=com.saucelabs.mydemoapp.android:id/billingCityAndStateTV');
  }

  get billingZipAndCountry() {
    return $('id=com.saucelabs.mydemoapp.android:id/billingZipAndCountryTV');
  }

  get deliveryCost() {
    return $('id=com.saucelabs.mydemoapp.android:id/amountTV');
  }

  get totalPrice() {
    return $('id=com.saucelabs.mydemoapp.android:id/totalAmountTV');
  }

  // Same id as the main button of the shipping and payment steps
  get placeOrderButton() {
    return $('id=com.saucelabs.mydemoapp.android:id/paymentBtn');
  }

  async scrollTo(element: ChainablePromiseElement) {
    await scrollTo(element);
  }

  async placeOrder() {
    await this.placeOrderButton.click();
  }
}

export default new OrderReviewScreen();
