import pluginNext from '@next/eslint-plugin-next';
import type { Linter } from 'eslint';
import { defineConfig } from 'eslint/config';
import reactConfig from 'ulint-config-react';

const nextConfig: Linter.Config[] = defineConfig([
  ...reactConfig,

  {
    files: ['**/*.jsx', '**/*.tsx'],
    name: 'ulint/next',
    plugins: {
      '@next/next': pluginNext,
    },

    rules: {
      ...pluginNext.configs.recommended.rules,
      ...pluginNext.configs['core-web-vitals'].rules,
    },
  },
  {
    ignores: ['.next/**', 'out/**', 'build/**', 'next-env.d.ts'],
  },
] as Linter.Config[]);

export default nextConfig;
