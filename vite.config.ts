import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base './' ensures seamless deployment to both:
//   - https://<user>.github.io/<repo>/ (project Pages)
//   - https://<org>.github.io/ or custom domains (root Pages)
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'static',
    sourcemap: false,
  },
});
