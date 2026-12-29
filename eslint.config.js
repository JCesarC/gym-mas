import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import reactHooks from 'eslint-plugin-react-hooks';
import tseslint from 'typescript-eslint';

const skippedTestMessage = 'Skipped, focused or pending tests are not allowed.';

export default defineConfig([
  globalIgnores([
    '**/dist/',
    '**/coverage/',
    '**/test-results/',
    '**/playwright-report/',
  ]),
  js.configs.recommended,
  tseslint.configs.strict,
  {
    // Rules cannot be turned off from a comment.
    linterOptions: { noInlineConfig: true },
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/ban-ts-comment': 'error',
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              regex: '^dexie([-/]|$)',
              message: 'Use a repository or a hook from apps/web/src/db/.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['apps/web/**/*.{ts,tsx}'],
    plugins: { 'react-hooks': reactHooks },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'error',
    },
  },
  {
    files: ['apps/web/src/db/**'],
    rules: { 'no-restricted-imports': 'off' },
  },
  {
    files: ['packages/core/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              regex: '^(react|dexie)([-/]|$)',
              message: 'packages/core has no UI and no storage.',
            },
            {
              regex: '(^|/)apps/|^@gymmas/',
              message: 'packages/core cannot depend on the apps.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['**/*.{test,spec}.{ts,tsx}'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector:
            'MemberExpression[property.name=/^(skip|skipIf|runIf|only|todo)$/]',
          message: skippedTestMessage,
        },
        {
          selector:
            'CallExpression[callee.name=/^(describe|it|test)$/] > ObjectExpression > Property[key.name=/^(skip|only|todo)$/]',
          message: skippedTestMessage,
        },
      ],
    },
  },
]);
