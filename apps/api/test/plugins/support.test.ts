import { test } from 'node:test'
import * as assert from 'node:assert/strict'

import Fastify from 'fastify'
import Support from '../../src/plugins/support.ts'

test('support works standalone', async (t) => {
  const fastify = Fastify()
  t.after(() => fastify.close())
  void fastify.register(Support)
  await fastify.ready()

  assert.equal(fastify.someSupport(), 'hugs')
})
