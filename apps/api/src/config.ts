import { z } from 'zod'

const apiConfig = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  INTEGRATION_MODE: z.literal('mock').default('mock'),
  FASTIFY_PORT: z
    .string()
    .regex(/^\d+$/)
    .default('3000')
    .transform(Number)
    .pipe(z.int().min(1).max(65535)),
  PUBLIC_ORIGIN: z
    .url({ protocol: /^https?$/ })
    .refine((value) => URL.parse(value)?.origin === value),
  BETTER_AUTH_SECRET: z
    .string()
    .min(32)
    .refine((value) => value.trim() === value),
})

export function loadApiConfig(env: NodeJS.ProcessEnv) {
  const result = apiConfig.safeParse(env)
  if (!result.success) {
    const fields = [...new Set(result.error.issues.map((issue) => issue.path[0]))].join(', ')
    throw new Error(`Invalid API configuration for ${fields}`)
  }
  if (result.data.NODE_ENV === 'production' && !result.data.PUBLIC_ORIGIN.startsWith('https://')) {
    throw new Error('Production PUBLIC_ORIGIN requires HTTPS')
  }
  return result.data
}
