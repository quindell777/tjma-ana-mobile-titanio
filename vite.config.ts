import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'
import { defineConfig } from 'vite'

export default defineConfig({
  // GitHub Pages serve o site em /tjma-ana-mobile-titanio/; em dev continua na raiz.
  base: process.env.GITHUB_PAGES ? '/tjma-ana-mobile-titanio/' : '/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': path.resolve(import.meta.dirname, 'src') },
  },
})
