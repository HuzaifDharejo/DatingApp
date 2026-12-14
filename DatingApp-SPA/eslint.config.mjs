import tseslint from 'typescript-eslint';

export default tseslint.config({
  files: ['**/*.ts'],
  extends: [tseslint.configs.base, tseslint.configs.eslintRecommended],
  rules: {
    'no-debugger': 'error',
    'no-constant-condition': 'error',
    'no-duplicate-case': 'error',
    'no-unreachable': 'error',
    '@typescript-eslint/no-duplicate-enum-values': 'error',
    '@typescript-eslint/no-non-null-asserted-optional-chain': 'error'
  }
});
