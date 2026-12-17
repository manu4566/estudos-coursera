import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Relative paths, so the build also works from a sub-folder (e.g. GitHub Pages).
  base: './',
  build: {
    // three.js alone is ~500 KB; it is expected.
    chunkSizeWarningLimit: 900,
  },
});
