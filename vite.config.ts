import react from '@vitejs/plugin-react';
import { defineConfig as viteDefineConfig } from 'vite';
import { defineConfig as vitestDefineConfig } from 'vitest/config';

// Vite config
const viteConfig = viteDefineConfig({
  plugins: [react()],
});

// Vitest config
const vitestConfig = vitestDefineConfig({
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/setupTests.ts',
    css: true,
  },
});

export default {
  ...viteConfig,
  ...vitestConfig,
};
