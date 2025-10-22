const js = require('@eslint/js');

// Plugins
const tsParser = require('@typescript-eslint/parser');
const tsPlugin = require('@typescript-eslint/eslint-plugin');
const importPlugin = require('eslint-plugin-import');
const nodePlugin = require('eslint-plugin-node');
const securityPlugin = require('eslint-plugin-security');
const promisePlugin = require('eslint-plugin-promise');
const unusedImports = require('eslint-plugin-unused-imports');
const prettierPlugin = require('eslint-plugin-prettier');

/**
 * Configuração recomendada para Node + TypeScript
 * - Regras focadas em qualidade (errors) e boas práticas (warnings)
 * - Overrides para entidades TypeORM e scripts/tools
 */
module.exports = [
  { ignores: ['dist/**', 'node_modules/**', '.turbo/**', 'eslint.config.cjs', '.eslintrc.cjs'] },
  js.configs.recommended,
  {
    // Ignorar artefatos de build e dependências
    ignores: ['dist/**', 'node_modules/**', '.turbo/**'],

    languageOptions: {
      parser: tsParser,
      parserOptions: {
        // Aponta para um tsconfig enxuto para o ESLint (crie tsconfig.eslint.json)
        project: './tsconfig.eslint.json',
        tsconfigRootDir: __dirname,
        ecmaVersion: 2020,
        sourceType: 'module',
      },
      globals: {
        require: 'readonly',
        process: 'readonly',
        console: 'readonly',
        __dirname: 'readonly',
        __filename: 'readonly',
      },
    },

    plugins: {
      '@typescript-eslint': tsPlugin,
      import: importPlugin,
      node: nodePlugin,
      security: securityPlugin,
      promise: promisePlugin,
      'unused-imports': unusedImports,
      prettier: prettierPlugin,
    },

    settings: {
      'import/resolver': {
        typescript: {},
      },
    },

    rules: {
      // Erros / qualidade
      'no-debugger': 'error',
      'no-undef': 'error',
      'no-duplicate-imports': 'error',
      'eqeqeq': 'error',
      'curly': 'error',
      'prefer-const': 'error',
      'no-var': 'error',

      // Console: normalmente warn em backend, off para scripts (override entries abaixo)
      'no-console': 'warn',

      // Imports
      'import/no-unresolved': 'error',
      'import/order': ['warn', {
        groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
        alphabetize: { order: 'asc', caseInsensitive: true }
      }],

      // Security and promises
      'security/detect-object-injection': 'warn',
      'no-eval': 'error',
      'no-implied-eval': 'error',
      'promise/always-return': 'warn',
      'promise/catch-or-return': 'error',

      // Unused imports (auto-fix friendly)
      'unused-imports/no-unused-imports': 'error',
      'unused-imports/no-unused-vars': ['warn', { 'vars': 'all', 'varsIgnorePattern': '^_', 'args': 'after-used', 'argsIgnorePattern': '^_' }],

      // TypeScript specific (use @typescript-eslint rules)
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
  // Regras que exigem parserServices (análise de tipos). Desativadas para
  // evitar erro quando o parserOptions.project não for propagado em todos
  // os contextos. Se quiser, podemos habilitar mais tarde com um setup
  // de parserOptions.project por arquivo.
  '@typescript-eslint/no-floating-promises': 'off',
  '@typescript-eslint/await-thenable': 'off',
  '@typescript-eslint/no-misused-promises': 'off',
      '@typescript-eslint/consistent-type-imports': ['warn', { prefer: 'type-imports' }],
      '@typescript-eslint/no-explicit-any': 'warn',
  '@typescript-eslint/strict-boolean-expressions': 'off',
      '@typescript-eslint/no-non-null-assertion': 'error', // desative por override nas entities

      // Prettier (integrar formatação)
      'prettier/prettier': 'warn',
    },
  },

  // Flat config: cada override vira um item separado com 'files'
  {
    files: ['src/adapter/persistence/entity/**'],
    rules: {
      '@typescript-eslint/no-non-null-assertion': 'off',
    },
  },
  {
    files: ['scripts/**', 'src/tools/**', 'bin/**'],
    languageOptions: { globals: { require: 'readonly', process: 'readonly', module: 'readonly', __dirname: 'readonly', __filename: 'readonly' } },
    rules: {
      'no-console': 'off',
    },
  },
  {
    files: ['**/*.spec.ts', '**/*.test.ts', 'test/**'],
    languageOptions: { globals: { jest: 'readonly' } },
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
    },
  },
  {
    files: ['*.cjs', '*.config.js', 'scripts/**'],
    languageOptions: { globals: { require: 'readonly', process: 'readonly', module: 'readonly', __dirname: 'readonly', __filename: 'readonly' } },
  },
];
