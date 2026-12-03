import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'

// Vite config — https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  // Listens on the local network too, as before, so phones on the same
  // Wi-Fi can open the dev server.
  server: {
    host: true,
    port: parseInt(process.env.PORT || '8443'),
    strictPort: true,
  },
  preview: {
    host: true,
    port: parseInt(process.env.PORT || '8443'),
  },
})
