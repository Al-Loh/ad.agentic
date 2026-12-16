import Fastify from 'fastify'
import { expect, onTestFinished, test } from 'vitest'
import sensible from '../../src/plugins/sensible.ts'

test('sensible registers the starter HTTP error helpers', async () => {
  const server = Fastify()
  onTestFinished(() => server.close())
  await server.register(sensible)
  expect(server.httpErrors.badRequest().statusCode).toBe(400)
})
