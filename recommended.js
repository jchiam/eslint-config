import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import { importX } from 'eslint-plugin-import-x';
import stylistic from '@stylistic/eslint-plugin';
import globals from 'globals';

// eslint-plugin-import-x is a drop-in fork of eslint-plugin-import with identical
// rule names, but its flat configs register the plugin under the `import-x`
// namespace. Re-register it under the legacy `import` namespace so consumers'
// existing `import/...` rule references and overrides keep working with zero
// renames. NOTE: import-x reads its `settings` under a hard-coded `import-x/`
// prefix internally, so settings keys (e.g. `import-x/resolver`) are left as-is
// — only the plugin key and rule names are remapped.
function asImportNamespace(config) {
  const next = { plugins: { import: config.plugins['import-x'] } };
  if (config.rules) {
    next.rules = Object.fromEntries(
      Object.entries(config.rules).map(([key, value]) => [key.replace(/^import-x\//, 'import/'), value]),
    );
  }
  if (config.settings) {
    next.settings = { ...config.settings };
    // The resolver is owned by the config block below (node resolver); drop the
    // fork's default `typescript` resolver so behaviour matches the previous
    // eslint-plugin-import setup and no extra resolver package is required.
    delete next.settings['import-x/resolver'];
  }
  return next;
}

export default [
  js.configs.recommended,
  ...tseslint.configs.recommended,
  asImportNamespace(importX.flatConfigs.recommended),
  asImportNamespace(importX.flatConfigs.typescript),
  {
    plugins: {
      '@stylistic': stylistic,
    },
    languageOptions: {
      globals: {
        ...globals.es2020,
        ...globals.node,
        ...globals.browser,
      },
      parserOptions: {
        ecmaVersion: 'latest',
      },
    },
    rules: {
      // TypeScript rules
      '@typescript-eslint/array-type': ['error', { default: 'generic' }],
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-shadow': 'error',
      '@typescript-eslint/no-use-before-define': 'error',

      // Disable base rules superseded by TypeScript equivalents
      'no-shadow': 'off',
      'no-use-before-define': 'off',

      // Best practice rules
      'camelcase': 'error',
      'eqeqeq': ['error', 'smart'],
      'func-style': ['error', 'declaration', { allowArrowFunctions: true }],
      'max-depth': 'warn',
      'max-lines': ['warn', { skipBlankLines: true, skipComments: true }],
      'no-bitwise': 'error',
      'no-continue': 'error',
      'no-else-return': 'warn',
      'no-lonely-if': 'error',
      'no-nested-ternary': 'error',
      'no-object-constructor': 'error',
      'no-unneeded-ternary': 'error',
      'operator-assignment': 'error',
      'prefer-object-spread': 'error',

      // ES6+ rules
      'no-duplicate-imports': 'error',
      'no-useless-computed-key': 'error',
      'no-var': 'error',
      'object-shorthand': 'error',
      'prefer-const': 'error',
      'prefer-destructuring': ['error', { array: false, object: true }],
      'prefer-numeric-literals': 'error',
      'prefer-template': 'error',

      // Formatting (via @stylistic/eslint-plugin)
      '@stylistic/arrow-parens': ['error', 'as-needed'],
      '@stylistic/arrow-spacing': 'error',
      '@stylistic/block-spacing': 'error',
      '@stylistic/brace-style': ['error', '1tbs', { allowSingleLine: true }],
      '@stylistic/comma-dangle': 'error',
      '@stylistic/comma-spacing': 'error',
      '@stylistic/comma-style': 'error',
      '@stylistic/computed-property-spacing': 'error',
      '@stylistic/eol-last': 'error',
      '@stylistic/function-call-spacing': 'error',
      '@stylistic/indent': ['error', 2, { SwitchCase: 1 }],
      '@stylistic/key-spacing': 'error',
      '@stylistic/keyword-spacing': 'error',
      // list-style replaces array-bracket-spacing, object-curly-spacing and object-property-newline
      // (deprecated in @stylistic v6). Its defaults keep their spacing: none inside [], one inside {}.
      // Lists that break after the opening bracket put one item per line; lists that don't, stay
      // unbroken between items. () and <> (arguments, parameters, generics) were never checked here.
      '@stylistic/list-style': ['error', { overrides: { '()': 'off', '<>': 'off' } }],
      '@stylistic/lines-around-comment': ['error', { beforeBlockComment: true, allowBlockStart: true }],
      '@stylistic/lines-between-class-members': ['error', 'always', { exceptAfterSingleLine: true }],
      '@stylistic/newline-per-chained-call': ['error', { ignoreChainWithDepth: 2 }],
      // @stylistic v6 changed the default `exceptions` to {}; keep v5's Property exception
      // (aligned object values are left to key-spacing).
      '@stylistic/no-multi-spaces': ['error', { ignoreEOLComments: true, exceptions: { Property: true } }],
      '@stylistic/no-multiple-empty-lines': 'error',
      '@stylistic/no-tabs': 'error',
      '@stylistic/no-trailing-spaces': 'error',
      '@stylistic/no-whitespace-before-property': 'error',
      '@stylistic/nonblock-statement-body-position': 'error',
      '@stylistic/operator-linebreak': ['error', 'after'],
      '@stylistic/quote-props': ['error', 'consistent-as-needed'],
      '@stylistic/quotes': ['error', 'single'],
      '@stylistic/rest-spread-spacing': 'error',
      '@stylistic/semi': 'error',
      '@stylistic/semi-style': 'error',
      '@stylistic/space-before-blocks': 'error',
      '@stylistic/space-before-function-paren': ['error', { anonymous: 'always', named: 'never', asyncArrow: 'always' }],
      '@stylistic/space-in-parens': 'error',
      '@stylistic/switch-colon-spacing': 'error',
      '@stylistic/template-curly-spacing': 'error',
    },
    settings: {
      'import-x/resolver': {
        node: {
          extensions: ['.js', '.jsx', '.ts', '.tsx', '.d.ts'],
          moduleDirectory: ['node_modules', 'src'],
        },
      },
    },
  },
];
