import { enterAddress, type Address } from './addressForm.js';

export type ShippingField = 'Full Name' | 'Address Line 1' | 'City' | 'Zip Code' | 'Country';

const ERROR_IDS: Record<ShippingField, string> = {
  'Full Name': 'fullNameErrorTV',
  'Address Line 1': 'address1ErrorTV',
  City: 'cityErrorTV',
  'Zip Code': 'zipErrorTV',
  Country: 'countryErrorTV',
};

class ShippingScreen {
  // Same id as the subtitle of the order review: the shipping step is the one with "Enter a shipping address"
  get subtitle() {
    return $('id=com.saucelabs.mydemoapp.android:id/enterShippingAddressTV');
  }

  // Same id as the main button of the payment step and the order review
  get toPaymentButton() {
    return $('id=com.saucelabs.mydemoapp.android:id/paymentBtn');
  }

  errorUnder(field: ShippingField) {
    return $(`id=com.saucelabs.mydemoapp.android:id/${ERROR_IDS[field]}`);
  }

  async enterAddress(address: Address) {
    await enterAddress(address);
  }

  async continueToPayment() {
    await this.toPaymentButton.click();
  }
}

export default new ShippingScreen();
