import { randomBytes } from 'node:crypto'
import Fastify from 'fastify'
import { onTestFinished, vi } from 'vitest'
import app from '../src/app.ts'

export async function build() {
  const server = Fastify()
  vi.stubEnv('NODE_ENV', 'test')
  vi.stubEnv('INTEGRATION_MODE', 'mock')
  vi.stubEnv('FASTIFY_PORT', '3000')
  vi.stubEnv('PUBLIC_ORIGIN', 'http://localhost:5173')
  vi.stubEnv('BETTER_AUTH_SECRET', randomBytes(32).toString('base64url'))
  onTestFinished(() => {
    vi.unstubAllEnvs()
    return server.close()
  })
  await server.register(app)
  return server
}
