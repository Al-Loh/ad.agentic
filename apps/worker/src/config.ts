import { z } from 'zod'

const workerConfig = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  INTEGRATION_MODE: z.literal('mock').default('mock'),
  WORKER_ENCRYPTION_KEY: z.string().regex(/^[A-Za-z0-9_-]{43}$/),
})

export function loadWorkerConfig(env: NodeJS.ProcessEnv) {
  const result = workerConfig.safeParse(env)
  if (!result.success) {
    const fields = [...new Set(result.error.issues.map((issue) => issue.path[0]))].join(', ')
    throw new Error(`Invalid worker configuration for ${fields}`)
  }
  return result.data
}
