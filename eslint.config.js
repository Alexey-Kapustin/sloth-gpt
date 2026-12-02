import js from '@eslint/js';
import stylistic from '@stylistic/eslint-plugin';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';
import { defineConfig, globalIgnores } from 'eslint/config';

const airbnbRules = {
  'array-callback-return': 'error',
  'dot-notation': 'error',
  eqeqeq: ['error', 'always', { null: 'ignore' }],
  'no-else-return': ['error', { allowElseIf: false }],
  'no-eval': 'error',
  'no-nested-ternary': 'error',
  'no-new-wrappers': 'error',
  'no-param-reassign': 'error',
  'no-unneeded-ternary': 'error',
  'no-var': 'error',
  'object-shorthand': 'error',
  'prefer-arrow-callback': ['error', { allowNamedFunctions: true }],
  'prefer-const': 'error',
  'prefer-object-spread': 'error',
  'prefer-rest-params': 'error',
  'prefer-spread': 'error',
  'prefer-template': 'error',
};

const relativeDynamicImport = {
  selector: 'ImportExpression[source.value=/^\\./]',
  message: 'Используйте абсолютный импорт через @/.',
};

const functionDeclaration = [
  'FunctionDeclaration',
  'VariableDeclaration:has(> VariableDeclarator[init.type=/^(ArrowFunctionExpression|FunctionExpression)$/])',
  'VariableDeclaration:has(> VariableDeclarator[init.callee.name=/^(useCallback|memo)$/])',
].join(', ');

const functionStatements = [
  { selector: functionDeclaration },
  {
    selector: `:matches(ExportNamedDeclaration, ExportDefaultDeclaration):has(> :matches(${functionDeclaration}))`,
  },
  {
    selector:
      'ExpressionStatement[expression.callee.name=/^use(Layout)?Effect$/]',
  },
];

export default defineConfig([
  globalIgnores(['dist', 'dist-ssr', '.husky/_', '.idea']),
  {
    files: ['**/*.{js,mjs,ts,tsx}'],
    extends: [js.configs.recommended],
    plugins: { '@stylistic': stylistic },
    rules: {
      ...airbnbRules,
      '@stylistic/padding-line-between-statements': [
        'error',
        { blankLine: 'always', prev: '*', next: functionStatements },
        { blankLine: 'always', prev: functionStatements, next: '*' },
        { blankLine: 'any', prev: 'function-overload', next: 'function' },
      ],
    },
  },
  {
    files: ['**/*.{js,mjs}', 'vite.config.ts'],
    languageOptions: { globals: globals.node },
  },
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
  },
  {
    files: ['src/**/*.{js,mjs,jsx,ts,tsx}'],
    languageOptions: { globals: globals.browser },
    rules: {
      'no-console': 'error',
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              regex: '^\\.{1,2}(/|$)',
              message: 'Используйте абсолютный импорт через @/.',
            },
          ],
        },
      ],
      'no-restricted-syntax': ['error', relativeDynamicImport],
    },
  },
  {
    files: ['src/shared/lib/logger.ts'],
    rules: { 'no-console': 'off' },
  },
  {
    files: ['src/**/*.{jsx,tsx}'],
    ignores: [
      'src/shared/ui/{Button,Dialog}/index.tsx',
      'src/shared/ui/{Form,Label,Input,TextArea,Select,Option}/index.tsx',
      'src/shared/ui/{Box,Main,Section,Article,Aside,Header,Footer,Nav}/index.tsx',
      'src/shared/ui/{OrderedList,ListItem,Image,Picture,PictureSource}/index.tsx',
      'src/shared/ui/{PageTitle,Heading,Text,Inline,Strong,SmallText,KeyboardKey,LineBreak}/index.tsx',
    ],
    rules: {
      'no-restricted-syntax': [
        'error',
        relativeDynamicImport,
        {
          selector:
            'JSXOpeningElement[name.type="JSXIdentifier"][name.name=/^[a-z]/]',
          message: 'Используйте компонент из @/shared/ui.',
        },
      ],
    },
  },
]);
