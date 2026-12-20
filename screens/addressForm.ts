// The shipping step and the billing address of the payment step use the same form, with the same ids.
// They are never on screen together.
export interface Address {
  fullName: string;
  address1: string;
  address2?: string;
  city: string;
  state?: string;
  zip: string;
  country: string;
}

// In the order of the form, so that filling it in only scrolls down
const FIELD_IDS: [keyof Address, string][] = [
  ['fullName', 'fullNameET'],
  ['address1', 'address1ET'],
  ['address2', 'address2ET'],
  ['city', 'cityET'],
  ['state', 'stateET'],
  ['zip', 'zipET'],
  ['country', 'countryET'],
];

// Scrolls down the current checkout step until the element is on screen; does nothing if it already is
export async function scrollTo(element: ChainablePromiseElement) {
  await element.scrollIntoView({ scrollableElement: $('id=com.saucelabs.mydemoapp.android:id/checkoutSV') });
}

// Leaves empty the optional fields that the address does not have
export async function enterAddress(address: Address) {
  for (const [name, id] of FIELD_IDS) {
    const value = address[name];
    if (value === undefined) continue;
    const field = $(`id=com.saucelabs.mydemoapp.android:id/${id}`);
    await scrollTo(field);
    await field.setValue(value);
  }
}
