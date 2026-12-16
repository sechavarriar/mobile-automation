import { defineParameterType } from '@wdio/cucumber-framework';
import type { UserType } from './users.js';
import type { LoginField } from '../screens/LoginScreen.js';
import type { SortOrder } from '../screens/ProductsScreen.js';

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
