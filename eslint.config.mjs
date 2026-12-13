import { defineConfig } from 'eslint/config';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

const eslintConfig = defineConfig([
  {
    ignores: ['.next/**', 'out/**', 'build/**', 'next-env.d.ts'],
  },
]);

export default eslintConfig;
