import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  root: import.meta.dirname,
  plugins: [react()],
  server: { port: 5273 },
  // Relative, so the build works both at a domain root and under a GitHub Pages
  // project path (/<repo>/) without having to know the repo name.
  base: './',
  build: { outDir: 'dist', emptyOutDir: true },
})
