import { randomBytes } from 'node:crypto'
import {
  appendFileSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  statSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { parseEnv } from 'node:util'
import { expect, onTestFinished, test } from 'vitest'
import { loadApiConfig } from '../apps/api/src/config.ts'
import { loadWebConfig } from '../apps/web/config.ts'
import { loadWorkerConfig } from '../apps/worker/src/config.ts'
import { prepareLocalConfig } from './setup-local.ts'

function workspace() {
  const root = mkdtempSync(join(tmpdir(), 'ad-agentic-setup-'))
  onTestFinished(() => rmSync(root, { recursive: true, force: true }))
  mkdirSync(join(root, 'apps/api'), { recursive: true })
  mkdirSync(join(root, 'apps/worker'))
  return {
    root,
    shared: join(root, '.env.local'),
    api: join(root, 'apps/api/.env.local'),
    worker: join(root, 'apps/worker/.env.local'),
  }
}

test('setup preserves overrides and comments, fills gaps and keeps secrets separate and stable', () => {
  const { root, shared, api, worker } = workspace()
  writeFileSync(shared, '# custom\nPUBLIC_ORIGIN=http://localhost:5011\nLOCAL_ONLY=keep')
  writeFileSync(api, 'BETTER_AUTH_SECRET=\n')
  const addresses = prepareLocalConfig(root)
  expect(addresses.Web).toBe('http://localhost:5011')
  expect(addresses.API).toBe('http://127.0.0.1:3000')
  const snapshot = () => [shared, api, worker].map((path) => readFileSync(path, 'utf8'))
  const first = snapshot()
  const publicSettings = readFileSync(shared, 'utf8')
  expect(publicSettings).toContain(
    '# custom\nPUBLIC_ORIGIN=http://localhost:5011\nLOCAL_ONLY=keep\n',
  )
  expect(parseEnv(publicSettings).INTEGRATION_MODE).toBe('mock')
  const apiSettings = readFileSync(api, 'utf8')
  const auth = parseEnv(apiSettings).BETTER_AUTH_SECRET
  const key = parseEnv(readFileSync(worker, 'utf8')).WORKER_ENCRYPTION_KEY
  expect(apiSettings.match(/^BETTER_AUTH_SECRET=/gm)).toHaveLength(1)
  expect(auth).toMatch(/^[A-Za-z0-9_-]{43}$/)
  expect(key).toMatch(/^[A-Za-z0-9_-]{43}$/)
  expect(auth).not.toBe(key)
  for (const path of [shared, api, worker]) expect(statSync(path).mode & 0o777).toBe(0o600)
  for (const secret of [auth, key]) {
    expect(publicSettings).not.toContain(secret)
    expect(JSON.stringify(addresses)).not.toContain(secret)
  }
  expect(prepareLocalConfig(root)).toEqual(addresses)
  expect(snapshot()).toEqual(first)
  appendFileSync(shared, 'FASTIFY_PORT=5011\n')
  expect(() => prepareLocalConfig(root)).toThrow('Duplicate local ports')
})

test('setup refuses to follow a symlink for credentials', () => {
  const { root, api } = workspace()
  const target = join(root, 'marker')
  writeFileSync(target, 'unchanged')
  symlinkSync(target, api)
  expect(() => prepareLocalConfig(root)).toThrow()
  expect(readFileSync(target, 'utf8')).toBe('unchanged')
})

test('setup rejects process secrets placed in the shared root env file', () => {
  for (const key of ['BETTER_AUTH_SECRET', 'WORKER_ENCRYPTION_KEY']) {
    const { root, shared } = workspace()
    writeFileSync(shared, `${key}=${randomBytes(32).toString('base64url')}\n`)
    expect(() => prepareLocalConfig(root)).toThrow('Keep process secrets out of .env.local')
  }
})

test('web accepts only a loopback origin and returns no server settings', () => {
  expect(
    loadWebConfig({ PUBLIC_ORIGIN: 'http://localhost:5173', BETTER_AUTH_SECRET: 'private' }),
  ).toEqual({ host: 'localhost', port: 5173 })
  for (const origin of [
    'http://user:password@localhost:5173',
    'http://localhost:5173/path',
    'http://example.com:5173',
    'http://localhost:0',
  ]) {
    expect(() => loadWebConfig({ PUBLIC_ORIGIN: origin })).toThrow(/PUBLIC_ORIGIN/)
  }
})

test('worker needs its own key in production and never reports secret values', () => {
  const env = { NODE_ENV: 'production', BETTER_AUTH_SECRET: randomBytes(32).toString('hex') }
  expect(() => loadWorkerConfig(env)).toThrow(
    /^Invalid worker configuration for WORKER_ENCRYPTION_KEY$/,
  )
  expect(() => loadWorkerConfig({ ...env, WORKER_ENCRYPTION_KEY: 'sensitive' })).toThrow(
    /^Invalid worker configuration for WORKER_ENCRYPTION_KEY$/,
  )
  const valid = { ...env, WORKER_ENCRYPTION_KEY: randomBytes(32).toString('base64url') }
  expect(loadWorkerConfig(valid)).not.toHaveProperty('BETTER_AUTH_SECRET')
  expect(loadWorkerConfig(valid).INTEGRATION_MODE).toBe('mock')
  expect(() => loadWorkerConfig({ ...valid, INTEGRATION_MODE: 'live' })).toThrow(/INTEGRATION_MODE/)
})

test('the API and worker accept the generated development configuration', () => {
  const { root, api, worker, shared } = workspace()
  prepareLocalConfig(root)
  const load = (path: string) => ({
    ...parseEnv(readFileSync(shared, 'utf8')),
    ...parseEnv(readFileSync(path, 'utf8')),
  })
  expect(loadApiConfig(load(api)).FASTIFY_PORT).toBe(3000)
  expect(loadWorkerConfig(load(worker)).INTEGRATION_MODE).toBe('mock')
})
