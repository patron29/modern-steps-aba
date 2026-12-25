import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Libraries change far less often than the site's own code. Shipping them
// in their own files lets returning visitors keep them cached when a page
// changes, and lets the browser download the pieces in parallel.
function vendorChunks(id) {
  if (!id.includes('node_modules')) return undefined
  if (/node_modules\/(react|react-dom|react-router|react-router-dom|scheduler)\//.test(id)) return 'react'
  if (/node_modules\/(framer-motion|motion-dom|motion-utils)\//.test(id)) return 'motion'
  return 'vendor'
}

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  build: isSsrBuild
    ? {}
    : { rollupOptions: { output: { manualChunks: vendorChunks } } },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
    css: false,
    // The prerender script imports the server bundle that `vite build --ssr`
    // writes. Tests run before any build, so they use its source instead.
    alias: [
      {
        find: /^.*\/dist-server\/entry-server\.js$/,
        replacement: fileURLToPath(new URL('./src/entry-server.jsx', import.meta.url)),
      },
    ],
    coverage: {
      provider: 'v8',
      include: ['src/**/*.{js,jsx}', 'scripts/**/*.mjs'],
      exclude: ['**/__tests__/**', 'src/test/**'],
      reporter: ['text', 'text-summary'],
      thresholds: { statements: 99, branches: 98, functions: 99, lines: 99 },
    },
  },
}))
