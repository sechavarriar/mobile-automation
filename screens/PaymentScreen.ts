import { enterAddress, scrollTo, type Address } from './addressForm.js';

export interface PaymentCard {
  holder: string;
  number?: string;
  expiration: string;
  securityCode: string;
}

export type PaymentField = 'Full Name' | 'Card Number' | 'Expiration Date' | 'Security Code';

const ERROR_IDS: Record<PaymentField, string> = {
  'Full Name': 'nameErrorTV',
  'Card Number': 'cardNumberErrorTV',
  'Expiration Date': 'expirationDateErrorTV',
  'Security Code': 'securityCodeErrorTV',
};

class PaymentScreen {
  get subtitle() {
    return $('id=com.saucelabs.mydemoapp.android:id/enterPaymentMethodTV');
  }

  get holderField() {
    return $('id=com.saucelabs.mydemoapp.android:id/nameET');
  }

  get cardNumberField() {
    return $('id=com.saucelabs.mydemoapp.android:id/cardNumberET');
  }

  get expirationField() {
    return $('id=com.saucelabs.mydemoapp.android:id/expirationDateET');
  }

  get securityCodeField() {
    return $('id=com.saucelabs.mydemoapp.android:id/securityCodeET');
  }

  // content-desc "Select if User billing address and shipping address are same" is a phrase for users
  get sameBillingAddressCheckbox() {
    return $('id=com.saucelabs.mydemoapp.android:id/billingAddressCB');
  }

  // Same id as the main button of the shipping step and the order review
  get reviewOrderButton() {
    return $('id=com.saucelabs.mydemoapp.android:id/paymentBtn');
  }

  // The card holder's message has another id (nameErrorTV)
  get billingNameError() {
    return $('id=com.saucelabs.mydemoapp.android:id/fullNameErrorTV');
  }

  errorUnder(field: PaymentField) {
    return $(`id=com.saucelabs.mydemoapp.android:id/${ERROR_IDS[field]}`);
  }

  async enterCard(card: PaymentCard) {
    await this.holderField.setValue(card.holder);
    if (card.number !== undefined) await this.cardNumberField.setValue(card.number);
    await this.expirationField.setValue(card.expiration);
    await this.securityCodeField.setValue(card.securityCode);
  }

  // The checkbox is ticked on arrival; unticking it shows the billing address form
  async useDifferentBillingAddress() {
    await scrollTo(this.sameBillingAddressCheckbox);
    await this.sameBillingAddressCheckbox.click();
  }

  async enterBillingAddress(address: Address) {
    await enterAddress(address);
  }

  async scrollToBillingNameError() {
    await scrollTo(this.billingNameError);
  }

  async reviewOrder() {
    await this.reviewOrderButton.click();
  }
}

export default new PaymentScreen();
