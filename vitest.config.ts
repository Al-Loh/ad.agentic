import { resolve } from 'node:path'
import { defineConfig } from 'vitest/config'

const workspacePackages = ['contracts', 'db', 'domain', 'adapters'] as const

export default defineConfig({
  resolve: {
    alias: workspacePackages.map((pkg) => ({
      find: new RegExp(`^@ad-agentic/${pkg}$`),
      replacement: resolve(import.meta.dirname, `packages/${pkg}/src/index.ts`),
    })),
  },
})
