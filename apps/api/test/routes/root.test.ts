import { test } from 'node:test'
import * as assert from 'node:assert/strict'
import { build } from '../helper.ts'

test('default root route', async (t) => {
  const app = await build(t)

  const res = await app.inject({
    url: '/'
  })
  assert.equal(res.statusCode, 200)
  assert.deepStrictEqual(JSON.parse(res.payload), { root: true })
})
