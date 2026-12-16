export const users = {
  standard: {
    username: 'bod@example.com',
    password: '10203040',
    listPosition: 1,
  },
  'locked out': {
    username: 'alice@example.com',
    password: '10203040',
    listPosition: 2,
  },
} as const;

export type UserType = keyof typeof users;
