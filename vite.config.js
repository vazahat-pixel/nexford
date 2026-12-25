import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const RESUME_PDF = 'public/resume/vazahat-qureshi-resume.pdf';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': path.resolve(root, 'src') },
  },
  define: {
    // Resolved at build/dev start: the resume UI only offers a download when the file exists.
    __HAS_RESUME_PDF__: JSON.stringify(fs.existsSync(path.resolve(root, RESUME_PDF))),
  },
  server: { port: 5173 },
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks(id) {
          // Keep Vite's tiny shared helpers with React, which every page loads.
          // Otherwise Rollup pulls them into the first manual chunk that uses them
          // (it was 'three'), and the entry then preloads the whole 3D library.
          if (id.includes('vite/preload-helper') || id.includes('commonjsHelpers') || id.includes('vite/modulepreload-polyfill')) return 'react';
          if (!id.includes('node_modules')) return undefined;
          if (/[\\/](three|@react-three|three-stdlib|troika|maath|meshline|camera-controls|@monogrid)[\\/]/.test(id)) return 'three';
          if (/[\\/](react|react-dom|scheduler|react-router|react-router-dom|@remix-run)[\\/]/.test(id)) return 'react';
          if (/[\\/](gsap|@gsap|lenis)[\\/]/.test(id)) return 'gsap';
          if (/[\\/]framer-motion[\\/]/.test(id)) return 'motion';
          return undefined;
        },
      },
    },
  },
});
