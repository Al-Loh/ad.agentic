import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { loadWebConfig } from './config.ts'

export default defineConfig(({ command, mode }) => ({
  plugins: [react()],
  envDir: false,
  envPrefix: [],
  server:
    command === 'serve'
      ? {
          ...loadWebConfig(loadEnv(mode, resolve(import.meta.dirname, '../..'), 'PUBLIC_ORIGIN')),
          strictPort: true,
        }
      : {},
}))
