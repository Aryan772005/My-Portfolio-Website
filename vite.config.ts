import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    target: 'es2022',
    cssMinify: 'lightningcss',
    rollupOptions: {
      output: {
        // Split the heavy libs so the hero paints without waiting on WebGL.
        manualChunks(id: string) {
          if (!id.includes('node_modules')) return
          if (/[\\/](three|@react-three)[\\/]/.test(id)) return 'three'
          if (/[\\/](framer-motion|motion-dom|motion-utils|gsap)[\\/]/.test(id)) return 'motion'
          if (/[\\/](react|react-dom|react-router|react-router-dom)[\\/]/.test(id)) return 'vendor'
        },
      },
    },
  },
})
