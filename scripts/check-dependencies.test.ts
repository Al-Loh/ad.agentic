import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { expect, onTestFinished, test } from 'vitest'
import {
  checkDependencies,
  checkRelativeImports,
  discoverWorkspaceProjects,
} from './check-dependencies.ts'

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
    checkDependencies('packages/contracts', {
      dependencies: { zod: '^4.6.7', 'drizzle-orm': '*', pg: '*' },
    }),
  ).toEqual(['drizzle-orm', 'pg'])
  expect(
    checkDependencies('apps/web', {
      dependencies: {
        '@ad-agentic/contracts': 'workspace:*',
        fastify: '*',
        '@fastify/sensible': '*',
        'drizzle-orm': '*',
        sharp: '*',
      },
    }),
  ).toEqual(['fastify', '@fastify/sensible', 'drizzle-orm', 'sharp'])
  expect(checkDependencies('apps/extra', {})).toEqual(['apps/extra (undeclared workspace project)'])
})

test('relative import checker catches cross-package escapes and allows intra-package folders', () => {
  const root = mkdtempSync(join(tmpdir(), 'ad-agentic-rel-'))
  onTestFinished(() => rmSync(root, { recursive: true, force: true }))
  mkdirSync(join(root, 'apps/web/src/features/api'), { recursive: true })
  mkdirSync(join(root, 'apps/web/src/features/auth'), { recursive: true })
  mkdirSync(join(root, 'packages/domain/src'), { recursive: true })
  mkdirSync(join(root, 'packages/extra'), { recursive: true })
  writeFileSync(join(root, 'apps/web/src/features/api/client.ts'), 'export const ok = true\n')
  writeFileSync(
    join(root, 'apps/web/src/features/auth/login.ts'),
    [
      '// import "../../../../packages/db/src/index.ts"',
      '/* export * from "../../../packages/domain/src/index.ts" */',
      "export { ok } from '../api/client.ts'",
    ].join('\n'),
  )
  writeFileSync(
    join(root, 'packages/domain/src/index.ts'),
    [
      'export function load() {',
      "  return import('../../db/src/index.ts')",
      '}',
      "export { ok } from './local.ts'",
    ].join('\n'),
  )
  expect(checkRelativeImports(root, 'apps/web')).toEqual([])
  expect(checkRelativeImports(root, 'packages/domain')).toEqual([
    'packages/domain/src/index.ts -> ../../db/src/index.ts',
  ])
  expect(discoverWorkspaceProjects(root)).toEqual(['apps/web', 'packages/domain', 'packages/extra'])
})

test('the real Biome rules reject forbidden web imports and explicit any while allowing intra-package folders', async () => {
  const root = mkdtempSync(join(tmpdir(), 'ad-agentic-biome-'))
  onTestFinished(() => rmSync(root, { recursive: true, force: true }))
  mkdirSync(join(root, 'apps/web/src/features/api'), { recursive: true })
  mkdirSync(join(root, 'apps/web/src/features/auth'), { recursive: true })
  for (const path of ['biome.json', '.gitignore', 'apps/web/package.json'])
    copyFileSync(path, join(root, path))
  const allowedSource = 'apps/web/src/features/auth/login.ts'
  writeFileSync(join(root, 'apps/web/src/features/api/client.ts'), 'export const ok = true\n')
  writeFileSync(join(root, allowedSource), "export { ok } from '../api/client.ts'\n")
  const okChild = spawn(resolve('node_modules/.bin/biome'), ['lint', allowedSource], { cwd: root })
  const [okStatus] = await once(okChild, 'close')
  expect(okStatus).toBe(0)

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
