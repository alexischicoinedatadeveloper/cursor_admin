/// <reference types="vitest/config" />
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const apiKey = env.CURSOR_ADMIN_API_KEY ?? ''

  // The Cursor Admin API uses HTTP Basic auth with the API key as the username
  // and an empty password. We build the header once here so the key never has
  // to reach the browser. Requests to `/api/*` are proxied to api.cursor.com.
  const basicAuth =
    apiKey.length > 0
      ? `Basic ${Buffer.from(`${apiKey}:`).toString('base64')}`
      : ''

  return {
    plugins: [react()],
    server: {
      host: '127.0.0.1',
      port: 5173,
      proxy: {
        '/api': {
          target: 'https://api.cursor.com',
          changeOrigin: true,
          secure: true,
          rewrite: (path) => path.replace(/^\/api/, ''),
          configure: (proxy) => {
            proxy.on('proxyReq', (proxyReq) => {
              if (basicAuth) {
                proxyReq.setHeader('Authorization', basicAuth)
              }
            })
          },
        },
      },
    },
    test: {
      globals: true,
      environment: 'jsdom',
      setupFiles: './src/test/setup.ts',
      css: false,
    },
  }
})
