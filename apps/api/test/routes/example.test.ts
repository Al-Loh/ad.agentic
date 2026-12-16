import * as assert from 'node:assert/strict'
import { test } from 'vitest'
import { build } from '../helper.ts'

test('example is loaded', async () => {
  const app = await build()

  const res = await app.inject({
    url: '/example',
  })

  assert.equal(res.statusCode, 200)
  assert.equal(res.payload, 'this is an example')
})
