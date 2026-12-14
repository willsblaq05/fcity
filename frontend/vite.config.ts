import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Relative base so the production build can be opened straight from disk
  // (file://) during a pitch, or dropped on any static host / subpath.
  base: './',
  build: {
    target: 'es2020',
    cssTarget: 'chrome100',
    // Surface the biggest offenders so the perf budget in docs/PHASE-1 stays honest.
    chunkSizeWarningLimit: 400,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router'],
          icons: ['lucide-react'],
        },
      },
    },
  },
});
