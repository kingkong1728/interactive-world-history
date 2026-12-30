import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    sourcemap: false
  },
  server: {
    host: '127.0.0.1',
    port: 5173
  }
});
