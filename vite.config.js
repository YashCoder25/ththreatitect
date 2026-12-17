import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { copyFileSync } from 'node:fs';

// GitHub Pages serves 404.html for unknown paths, which lets the app's NotFound route render.
const spaFallback = { name: 'spa-404', closeBundle: () => copyFileSync('dist/index.html', 'dist/404.html') };

export default defineConfig({
  base: process.env.VERCEL ? '/' : '/ththreatitect/',
  plugins: [react(), spaFallback],
  build: {
    target: 'es2019',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          motion: ['framer-motion'],
          three: ['three', '@react-three/fiber'],
          scroll: ['gsap', 'lenis'],
        },
      },
    },
  },
});
