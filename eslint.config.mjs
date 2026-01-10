// @ts-check

import eslint from '@eslint/js';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig(
  eslint.configs.recommended,
  tseslint.configs.recommended,
  {
    ignores: ['dist/**', 'temp/**'],
  },
  {
    rules: {
        'prefer-const': 'off',
        '@typescript-eslint/no-explicit-any': 'off',
    }
  }
);