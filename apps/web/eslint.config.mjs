import { FlatCompat } from '@eslint/eslintrc'
import prettier from 'eslint-config-prettier/flat'
import unicorn from 'eslint-plugin-unicorn'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const compat = new FlatCompat({
  baseDirectory: dirname(fileURLToPath(import.meta.url)),
})

const eslintConfig = [
  ...compat.extends('next/core-web-vitals', 'next/typescript'),
  // Turns off the rules that would fight Prettier. Must come before the readability rules.
  prettier,
  {
    plugins: { unicorn },
    rules: {
      // Braces on every conditional, loop and switch case.
      curly: ['error', 'all'],
      'unicorn/switch-case-braces': ['error', 'always'],

      // Explicit control flow.
      'default-case-last': 'error',
      eqeqeq: ['error', 'always', { null: 'ignore' }],
      'no-else-return': ['error', { allowElseIf: false }],
      'no-fallthrough': 'error',
      'no-lonely-if': 'error',
      'no-nested-ternary': 'error',

      // One thing per statement.
      'no-multi-assign': 'error',
      'no-sequences': 'error',
      'one-var': ['error', 'never'],

      'no-var': 'error',
      'prefer-const': 'error',
      'object-shorthand': 'error',
      'prefer-template': 'error',
    },
  },
  {
    ignores: ['.next/**', 'next-env.d.ts', 'storybook-static/**', 'coverage/**'],
  },
]

export default eslintConfig
