import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // It downloads the fonts while building, and some of Google's answers fail the build
    // (vercel/next.js#99114). The house faces come from @dataimago/css (src/app/globals.css).
    rules: { 'no-restricted-imports': ['error', { paths: ['next/font/google'] }] },
  },
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts']),
]);

export default eslintConfig;
