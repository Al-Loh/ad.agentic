import { randomBytes } from 'node:crypto'
import {
  closeSync,
  constants,
  fchmodSync,
  fstatSync,
  openSync,
  readFileSync,
  writeFileSync,
} from 'node:fs'
import { createServer } from 'node:net'
import { join } from 'node:path'
import { parseEnv } from 'node:util'
import { loadApiConfig } from '../apps/api/src/config.ts'
import { loadWebConfig } from '../apps/web/config.ts'
import { loadWorkerConfig } from '../apps/worker/src/config.ts'

function fillMissing(path: string, template: string) {
  const defaults = parseEnv(
    readFileSync(new URL(`../config/${template}.env.example`, import.meta.url), 'utf8'),
  )
  const flags = constants.O_RDWR | constants.O_CREAT | constants.O_APPEND | constants.O_NOFOLLOW
  const fd = openSync(path, flags, 0o600)
  try {
    const stat = fstatSync(fd)
    if (!stat.isFile() || stat.nlink !== 1) throw new Error('Expected a private regular file')
    if (stat.mode & 0o077) fchmodSync(fd, 0o600)
    const original = readFileSync(fd, 'utf8')
    const env = parseEnv(original)
    const additions = []
    for (const [key, value] of Object.entries(defaults)) {
      if (env[key]?.trim()) continue
      // Empty template values are credentials, generated independently on this machine.
      const next = value || randomBytes(32).toString('base64url')
      additions.push(`${key}=${next}\n`)
    }
    const separator = original && !original.endsWith('\n') ? '\n' : ''
    const suffix = separator + additions.join('')
    if (additions.length) writeFileSync(fd, suffix)
    return parseEnv(original + suffix)
  } finally {
    closeSync(fd)
  }
}

function servicePort(value: string | undefined) {
  const port = Number(value)
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Invalid local port')
  return port
}

export function prepareLocalConfig(root: string) {
  const shared = fillMissing(join(root, '.env.local'), 'local')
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
  } catch {
    console.error(
      'Local setup failed. Check development mode, file permissions, mock mode, distinct ports and local config against config/*.env.example.',
    )
    process.exitCode = 1
  }
}
