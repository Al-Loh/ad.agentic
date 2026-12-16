import { randomBytes } from 'node:crypto'
import {
  closeSync,
  constants,
  fchmodSync,
  fstatSync,
  ftruncateSync,
  openSync,
  readFileSync,
  writeSync,
} from 'node:fs'
import { createServer } from 'node:net'
import { join } from 'node:path'
import { parseEnv } from 'node:util'
import { loadApiConfig } from '../apps/api/src/config.ts'
import { loadWebConfig } from '../apps/web/config.ts'
import { loadWorkerConfig } from '../apps/worker/src/config.ts'

function readTemplate(template: string) {
  return parseEnv(
    readFileSync(new URL(`../config/${template}.env.example`, import.meta.url), 'utf8'),
  )
}

function fillEmptyLine(content: string, key: string, value: string) {
  const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const pattern = new RegExp(`^(${escaped}=)[ \\t]*$`, 'm')
  if (!pattern.test(content)) return null
  return content.replace(pattern, `$1${value}`)
}

function fillMissing(path: string, template: string) {
  const defaults = readTemplate(template)
  const flags = constants.O_RDWR | constants.O_CREAT | constants.O_NOFOLLOW
  const fd = openSync(path, flags, 0o600)
  try {
    const stat = fstatSync(fd)
    if (!stat.isFile() || stat.nlink !== 1) throw new Error('Expected a private regular file')
    if (stat.mode & 0o077) fchmodSync(fd, 0o600)
    const original = readFileSync(fd, 'utf8')
    const env = parseEnv(original)
    let updated = original
    const additions: string[] = []
    for (const [key, value] of Object.entries(defaults)) {
      if (env[key]?.trim()) continue
      // Empty template values are credentials, generated independently on this machine.
      const next = value || randomBytes(32).toString('base64url')
      const replaced = fillEmptyLine(updated, key, next)
      if (replaced !== null) {
        updated = replaced
      } else {
        additions.push(`${key}=${next}\n`)
      }
    }
    if (additions.length) {
      const separator = updated && !updated.endsWith('\n') ? '\n' : ''
      updated += separator + additions.join('')
    }
    if (updated !== original) {
      ftruncateSync(fd, 0)
      writeSync(fd, updated, 0, 'utf8')
    }
    return parseEnv(updated)
  } finally {
    closeSync(fd)
  }
}

function servicePort(value: string | undefined) {
  const port = Number(value)
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Invalid local port')
  return port
}

function privateSecretKeys() {
  const keys = new Set<string>()
  for (const template of ['api', 'worker']) {
    for (const [key, value] of Object.entries(readTemplate(template))) {
      if (!value?.trim()) keys.add(key)
    }
  }
  return keys
}

export function prepareLocalConfig(root: string) {
  const shared = fillMissing(join(root, '.env.local'), 'local')
  for (const key of privateSecretKeys()) {
    if (Object.hasOwn(shared, key)) {
      throw new Error('Keep process secrets out of .env.local')
    }
  }
  const web = loadWebConfig(shared)
  const api = loadApiConfig({ ...shared, ...fillMissing(join(root, 'apps/api/.env.local'), 'api') })
  loadWorkerConfig({ ...shared, ...fillMissing(join(root, 'apps/worker/.env.local'), 'worker') })
  const addresses = {
    Web: `http://${web.host}:${web.port}`,
    API: `http://127.0.0.1:${api.FASTIFY_PORT}`,
    Inbox: `http://127.0.0.1:${servicePort(shared.INBOX_PORT)}`,
    PostgreSQL: `postgresql://127.0.0.1:${servicePort(shared.POSTGRES_PORT)}`,
    Storage: `http://127.0.0.1:${servicePort(shared.STORAGE_PORT)}`,
  }
  const ports = Object.values(addresses).map((address) => new URL(address).port || '80')
  if (new Set(ports).size !== ports.length) throw new Error('Duplicate local ports')
  return addresses
}

export function portAvailable(host: string, port: number) {
  return new Promise<boolean>((resolve) => {
    const server = createServer()
    server.once('error', () => resolve(false))
    server.listen(port, host, () => server.close(() => resolve(true)))
  })
}

if (import.meta.main) {
  try {
    if (process.env.NODE_ENV === 'production') throw new Error('Local setup only')
    const addresses = prepareLocalConfig(process.cwd())
    for (const [service, address] of Object.entries(addresses)) {
      const { hostname, port } = new URL(address)
      const available = await portAvailable(hostname, Number(port || '80'))
      console.log(`${service}  ${address}  ${available ? 'available' : 'unavailable'}`)
      if (!available) process.exitCode = 1
    }
  } catch (error) {
    const detail = error instanceof Error ? error.message : 'Unknown error'
    console.error(`Local setup failed: ${detail}`)
    process.exitCode = 1
  }
}
