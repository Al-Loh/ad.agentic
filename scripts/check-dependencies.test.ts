import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { expect, onTestFinished, test } from 'vitest'
import { checkDependencies } from './check-dependencies.ts'

test('adding a disallowed dependency to a manifest cannot legitimize an import', () => {
  for (const [project, target] of [
    ['apps/web', 'db'],
    ['apps/api', 'worker'],
    ['packages/contracts', 'domain'],
    ['packages/db', 'adapters'],
    ['packages/adapters', 'db'],
    ['packages/domain', 'api'],
  ] as const) {
    const name = `@ad-agentic/${target}`
    expect(checkDependencies(project, { devDependencies: { [name]: 'workspace:*' } })).toEqual([
      name,
    ])
  }
  expect(
    checkDependencies('packages/domain', { dependencies: { fastify: '*', openai: '*' } }),
  ).toEqual(['fastify', 'openai'])
  expect(
    checkDependencies('apps/web', { dependencies: { '@ad-agentic/contracts': 'workspace:*' } }),
  ).toEqual([])
})

test('the real Biome rules reject forbidden web imports and explicit any', async () => {
  const root = mkdtempSync(join(tmpdir(), 'ad-agentic-biome-'))
  onTestFinished(() => rmSync(root, { recursive: true, force: true }))
  mkdirSync(join(root, 'apps/web/src'), { recursive: true })
  for (const path of ['biome.json', '.gitignore', 'apps/web/package.json'])
    copyFileSync(path, join(root, path))
  const source = 'apps/web/src/probe.ts'
  writeFileSync(
    join(root, source),
    [
      "import '@ad-agentic/db'",
      "export * from '../../../packages/domain/src/index.ts'",
      "export const load = () => import('@ad-agentic/adapters')",
      'export type Forbidden = any',
    ].join('\n'),
  )
  const child = spawn(resolve('node_modules/.bin/biome'), ['lint', source], { cwd: root })
  let output = ''
  child.stderr.on('data', (chunk) => {
    output += chunk
  })
  const [status] = await once(child, 'close')
  expect(status).toBe(1)
  expect(output).toContain('noUndeclaredDependencies')
  expect(output).toContain('@ad-agentic/db')
  expect(output).toContain('@ad-agentic/adapters')
  expect(output).toContain('noRestrictedImports')
  expect(output).toContain('noExplicitAny')
})
