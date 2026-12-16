import { defineParameterType } from '@wdio/cucumber-framework';
import { users, type UserType } from './users.js';
import type { LoginField } from '../screens/LoginScreen.js';

defineParameterType({
  name: 'persona',
  regexp: new RegExp(Object.keys(users).join('|')),
  transformer: (persona: string) => persona as UserType,
});

defineParameterType({
  name: 'loginField',
  regexp: /username|password/,
  transformer: (field: string) => field as LoginField,
});