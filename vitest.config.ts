import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { defineConfig } from 'vitest/config';

const root = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      '&network': path.resolve(root, 'src/network'),
      '&constants': path.resolve(root, 'src/constants'),
      '&containers': path.resolve(root, 'src/containers'),
      '&pages': path.resolve(root, 'src/pages'),
      '&ui': path.resolve(root, 'src/ui'),
    },
  },
  test: {
    environment: 'jsdom',
    include: ['src/**/__tests__/**/*.test.{ts,tsx}'],
  },
});
