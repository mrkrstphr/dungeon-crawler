/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves this app from /dungeon-crawler/, Netlify serves from /.
  // GITHUB_PAGES is set by the Pages workflow only.
  base: process.env.GITHUB_PAGES ? '/dungeon-crawler/' : '/',
  test: {
    environment: 'jsdom',
  },
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
    tailwindcss(),
  ],
});
