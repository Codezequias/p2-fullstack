import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const proxyDaApi = { '/api': 'http://localhost:8080' }

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@': path.resolve(import.meta.dirname, './src') } },
  server: { proxy: proxyDaApi },
  preview: { proxy: proxyDaApi },
})
