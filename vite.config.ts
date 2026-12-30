import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

// No GitHub Pages o site fica em /loja-na-quadra/; no computador, na raiz.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/loja-na-quadra/' : '/',
  plugins: [react()],
  test: { environment: 'jsdom', setupFiles: './src/testes.ts', restoreMocks: true },
}));
