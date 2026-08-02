import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // GitHub repository: jack-3d-portfolio
  // Published URL: https://YOUR_USERNAME.github.io/jack-3d-portfolio/
  base: '/jack-3d-portfolio/',
});
