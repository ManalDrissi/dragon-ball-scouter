import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Builds the <fighter-card> widget into one file, with Vue included.
// It runs after the app build and adds the file to the same dist folder.
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
  },
  build: {
    emptyOutDir: false,
    copyPublicDir: false,
    lib: {
      entry: 'src/widget/main.ts',
      formats: ['es'],
      fileName: () => 'fighter-card.js',
    },
  },
})
