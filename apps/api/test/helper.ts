import type { TestContext } from 'node:test'
import Fastify from 'fastify'
import app from '../src/app.ts'

export async function build(t: TestContext) {
  const server = Fastify()
  t.after(() => server.close())
  await server.register(app)
  return server
}
