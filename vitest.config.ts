import { defineConfig } from 'vitest/config'

export default defineConfig({
  // SDK sourcemaps reference unpublished files; skip loading them during transform.
  server: {
    sourcemapIgnoreList: () => true,
  },
  test: {
    include: ['tests/**/*.spec.{ts,tsx}'],
    pool: 'forks',
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    // SDK packages ship browser bundles with CSS imports; keep them vite-transformed.
    server: {
      deps: {
        inline: [/@deepseek-ai\//],
      },
    },
  },
})
