import { randomBytes } from 'node:crypto'
import { expect, test } from 'vitest'
import { loadApiConfig } from '../src/config.ts'

test('API production checks report missing and malformed fields without values', () => {
  const env = {
    NODE_ENV: 'production',
    WORKER_ENCRYPTION_KEY: randomBytes(32).toString('base64url'),
  }
  expect(() => loadApiConfig(env)).toThrow(
    /^Invalid API configuration for PUBLIC_ORIGIN, BETTER_AUTH_SECRET$/,
  )
  expect(() =>
    loadApiConfig({ ...env, PUBLIC_ORIGIN: 'not-a-url', BETTER_AUTH_SECRET: 'sensitive' }),
  ).toThrow(/^Invalid API configuration for PUBLIC_ORIGIN, BETTER_AUTH_SECRET$/)
  expect(() =>
    loadApiConfig({
      ...env,
      PUBLIC_ORIGIN: 'https://app.example.com',
      BETTER_AUTH_SECRET: ` ${randomBytes(32).toString('base64url')} `,
    }),
  ).toThrow(/^Invalid API configuration for BETTER_AUTH_SECRET$/)
  const settings = { ...env, BETTER_AUTH_SECRET: randomBytes(32).toString('base64url') }
  expect(() => loadApiConfig({ ...settings, PUBLIC_ORIGIN: 'http://localhost:5173' })).toThrow(
    /HTTPS/,
  )
  const valid = { ...settings, PUBLIC_ORIGIN: 'https://app.example.com' }
  expect(loadApiConfig(valid)).not.toHaveProperty('WORKER_ENCRYPTION_KEY')
  expect(loadApiConfig(valid).INTEGRATION_MODE).toBe('mock')
  for (const port of ['0', '65536', 'invalid']) {
    expect(() => loadApiConfig({ ...valid, FASTIFY_PORT: port })).toThrow(
      /^Invalid API configuration for FASTIFY_PORT$/,
    )
  }
  expect(() => loadApiConfig({ ...valid, INTEGRATION_MODE: 'live' })).toThrow(/INTEGRATION_MODE/)
})

test('workspace packages resolve from source before build', async () => {
  expect(await import('@ad-agentic/contracts')).toBeDefined()
})
