import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import { configs as wdio } from 'eslint-plugin-wdio';
import globals from 'globals';
import prettier from 'eslint-config-prettier';

export default tseslint.config(
  { ignores: ['node_modules/', 'reports/', 'apps/', 'allure-results/', 'allure-report/', 'history/'] },

  js.configs.recommended,
  ...tseslint.configs.recommendedTypeChecked,
  wdio['flat/recommended'],

  {
    files: ['**/*.ts'],
    languageOptions: {
      globals: globals.node,
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      '@typescript-eslint/no-floating-promises': 'error',
    },
  },

  { files: ['eslint.config.mjs'], ...tseslint.configs.disableTypeChecked },
  prettier,
);
