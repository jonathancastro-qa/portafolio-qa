import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const vitest = process.env.VITEST === 'true'

  return {
    ...(vitest
      ? {
          esbuild: {
            jsx: 'automatic',
          },
        }
      : {}),
    plugins: [react()],
    base: mode === 'production' ? '/qa-portafolio/' : '/',
    test: {
      globals: true,
      environment: 'jsdom',
      setupFiles: './src/setupTests.js',
    },
  }
})
