export const users = {
  standard: {
    username: 'bod@example.com',
    password: '10203040',
  },
  'locked out': {
    username: 'alice@example.com',
    password: '10203040',
  },
} as const;

export type UserType = keyof typeof users;