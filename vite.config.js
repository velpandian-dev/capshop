import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'CapShop',
        short_name: 'CapShop',
        start_url: '/',
        display: 'standalone',
        theme_color: '#4f46e5',
        background_color: '#ffffff',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
        ],
      },
      workbox: {
        runtimeCaching: [
          {
            // cache public GET data only, not the signed-in /auth calls
            urlPattern: /^https:\/\/dummyjson\.com\/products/,
            handler: 'NetworkFirst',
            options: { cacheName: 'api', expiration: { maxEntries: 60 } },
          },
          {
            urlPattern: /^https:\/\/cdn\.dummyjson\.com\//,
            handler: 'CacheFirst',
            options: { cacheName: 'images', expiration: { maxEntries: 100 } },
          },
        ],
      },
    }),
  ],
})
