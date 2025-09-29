import reactThreePlugin from '@react-three/eslint-plugin';
import reactPlugin from 'eslint-plugin-react';
import reactNativePlugin from 'eslint-plugin-react-native';

export default [
  {
    plugins: {
      react: reactPlugin,
      'react-native': reactNativePlugin,
    },
    languageOptions: {
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    rules: {},
    files: ['**/*.js', '**/*.jsx'],
    ignores: ['node_modules/', 'dist/'],
  },

  {
    plugins: {
      '@react-three': reactThreePlugin,
    },
    extends: [reactThreePlugin.configs.recommended],
    files: ['**/*.js', '**/*.jsx'],
  },
];
