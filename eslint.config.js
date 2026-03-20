import js from '@eslint/js'
import globals from 'globals'
import importPlugin from 'eslint-plugin-import'

export default [
  js.configs.recommended,

  {
    plugins: {
      import: importPlugin
    },
    settings: {
      'import/resolver': {
        alias: {
          map: [
            ['#config', './src/config'],
            ['#controllers', './src/controllers'],
            ['#routes', './src/routes'],
            ['#utils', './src/utils'],
            ['#validator', './src/validations'],
            ['#src', './src']
          ],
          extensions: ['.js', '.jsx', '.mjs']
        }
      }
    },
    languageOptions: {
      ecmaVersion: 2021,
      sourceType: 'module',
      globals: {
        ...globals.node
      }
    },
    rules: {
      'import/no-unresolved': 'error',
      'import/named': 'error',
      'import/order': [
        'warn',
        {
          groups: [
            'builtin',
            'external',
            'internal',
            'parent',
            'sibling',
            'index'
          ],
          'newlines-between': 'always'
        }
      ],
      'no-unused-vars': 'warn',
      'no-console': 'off',
      'prefer-const': 'error'
    }
  }
]
