import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { defineConfig } from 'vitest/config';

const root = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      '&types': path.resolve(root, 'src/types'),
      '&constants': path.resolve(root, 'src/constants'),
      '&utils': path.resolve(root, 'src/utils'),
      '&containers': path.resolve(root, 'src/containers'),
      '&hooks': path.resolve(root, 'src/hooks'),
      '&pages': path.resolve(root, 'src/pages'),
      '&ui': path.resolve(root, 'src/ui'),
    },
  },
  test: {
    environment: 'jsdom',
    include: ['src/**/__tests__/**/*.test.{ts,tsx}'],
  },
});
