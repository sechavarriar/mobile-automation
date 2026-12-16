import { defineParameterType } from '@wdio/cucumber-framework';
import { users, type UserType } from './users.js';
import type { LoginField } from '../screens/LoginScreen.js';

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