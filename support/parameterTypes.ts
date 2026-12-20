import { defineParameterType } from '@wdio/cucumber-framework';
import type { UserType } from './users.js';
import type { LoginField } from '../screens/LoginScreen.js';
import type { PaymentField } from '../screens/PaymentScreen.js';
import type { SortOrder } from '../screens/ProductsScreen.js';
import type { ShippingField } from '../screens/ShippingScreen.js';

// Literal on purpose: the VS Code Cucumber extension cannot evaluate computed regexps.
// Keep in sync with the keys in support/users.ts.
defineParameterType({
  name: 'persona',
  regexp: /standard|locked out/,
  transformer: (persona: string) => persona as UserType,
});

defineParameterType({
  name: 'loginField',
  regexp: /username|password/,
  transformer: (field: string) => field as LoginField,
});

// Literal on purpose, like the others. Keep in sync with SortOrder in screens/ProductsScreen.ts.
// The option is quoted in Gherkin because it is text the shopper reads on screen.
defineParameterType({
  name: 'sortOrder',
  regexp: /"(Name - Ascending|Name - Descending|Price - Ascending|Price - Descending)"/,
  transformer: (order: string) => order as SortOrder,
});

// A product's place in the catalog order, as a zero-based index.
defineParameterType({
  name: 'ordinal',
  regexp: /first|second/,
  transformer: (ordinal: string) => (ordinal === 'first' ? 0 : 1),
});

// Literal on purpose, like the others. Keep in sync with ShippingField in screens/ShippingScreen.ts
// and PaymentField in screens/PaymentScreen.ts. Quoted in Gherkin because the shopper reads them on screen.
defineParameterType({
  name: 'shippingField',
  regexp: /"(Full Name|Address Line 1|City|Zip Code|Country)"/,
  transformer: (field: string) => field as ShippingField,
});

defineParameterType({
  name: 'paymentField',
  regexp: /"(Full Name|Card Number|Expiration Date|Security Code)"/,
  transformer: (field: string) => field as PaymentField,
});
