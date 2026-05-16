import fs from 'node:fs'
import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const isGhPages = process.env.GH_PAGES === '1'

// https://vite.dev/config/
export default defineConfig({
  // User site: https://waynejjlinlong.github.io (repo root /docs)
  base: '/',
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'gh-pages-spa-fallback',
      closeBundle() {
        if (!isGhPages) return
        const outDir = path.resolve(__dirname, 'docs')
        const index = path.join(outDir, 'index.html')
        fs.copyFileSync(index, path.join(outDir, '404.html'))
      },
    },
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    outDir: isGhPages ? 'docs' : 'dist',
    emptyOutDir: true,
  },
})
