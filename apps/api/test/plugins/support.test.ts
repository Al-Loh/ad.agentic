import * as assert from 'node:assert/strict'
import Fastify from 'fastify'
import { onTestFinished, test } from 'vitest'
import Support from '../../src/plugins/support.ts'

test('support works standalone', async () => {
  const fastify = Fastify()
  onTestFinished(() => fastify.close())
  void fastify.register(Support)
  await fastify.ready()

  assert.equal(fastify.someSupport(), 'hugs')
})
