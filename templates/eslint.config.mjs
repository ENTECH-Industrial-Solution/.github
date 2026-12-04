// Copy to the repo root (next to package.json). For plain browser JS loaded with <script> tags,
// e.g. robot_web_ui. Next.js / Vite repos: keep the ESLint config the framework generated instead.
// npm i -D eslint @eslint/js globals prettier
import js from '@eslint/js';
import globals from 'globals';

export default [
  js.configs.recommended,
  {
    files: ['**/*.js'], // .mjs files (this config) stay ES modules
    languageOptions: {
      sourceType: 'script', // classic <script> tags; use 'module' if the code uses import/export
      globals: { ...globals.browser },
    },
  },
];
