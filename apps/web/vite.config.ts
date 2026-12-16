import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { loadWebConfig } from './config.ts'

export default defineConfig(({ command, mode, isPreview }) => {
  const isDevServer = command === 'serve' && !isPreview
  return {
    plugins: [react()],
    envDir: false,
    envPrefix: [],
    resolve: isDevServer
      ? {
          alias: [
            {
              find: /^@ad-agentic\/contracts$/,
              replacement: resolve(import.meta.dirname, '../../packages/contracts/src/index.ts'),
            },
          ],
        }
      : {},
    server: isDevServer
      ? {
          ...loadWebConfig(loadEnv(mode, resolve(import.meta.dirname, '../..'), 'PUBLIC_ORIGIN')),
          strictPort: true,
        }
      : {},
  }
})
