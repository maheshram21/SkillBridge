import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const frontendRoot = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  root: frontendRoot,
  envDir: frontendRoot,
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': frontendRoot },
  },
  server: {
    fs: {
      allow: [frontendRoot],
      deny: [
        '**/.env*', '**/*.{crt,pem,key}', '**/.git/**',
        '**/backend/**', '**/server.ts', '**/dist/server.cjs*',
        '**/src/server/**', '**/src/models/**',
      ],
    },
    hmr: process.env.DISABLE_HMR !== 'true',
    watch: process.env.DISABLE_HMR === 'true' ? null : {},
  },
});

