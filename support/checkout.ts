import type { Address } from '../screens/addressForm.js';
import type { PaymentCard } from '../screens/PaymentScreen.js';

// Every value is different, so a screen that shows the wrong one cannot pass
export const shippingAddress = {
  fullName: 'Test Shopper',
  address1: 'Sample Street 45',
  address2: 'Floor 2',
  city: 'Springfield',
  state: 'Sample State',
  zip: '12345',
  country: 'Sampleland',
} as const satisfies Address;

export const billingAddress = {
  fullName: 'Billing Person',
  address1: 'Invoice Road 9',
  address2: 'Suite 7',
  city: 'Shelbyville',
  state: 'Other State',
  zip: '67890',
  country: 'Otherland',
} as const satisfies Address;

// Public Visa test number; its last digits differ from the first ones
export const card = {
  holder: 'Card Tester',
  number: '4012 8888 8888 1881',
  expiration: '12/30',
  securityCode: '456',
} as const satisfies PaymentCard;
