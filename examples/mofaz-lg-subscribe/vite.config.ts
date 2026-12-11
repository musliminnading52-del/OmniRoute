import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base './' keeps asset paths relative so the build works from any sub-folder or static host.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  // Tailwind runs through its Vite plugin; an inline config stops Vite loading a parent folder's postcss.config.
  css: { postcss: { plugins: [] } },
  test: { include: ['src/**/*.test.ts'] },
})
