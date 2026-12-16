import { z } from 'zod'

// Only the development server needs a configured origin. The built SPA uses same-origin paths.
export function loadWebConfig(env: Record<string, string | undefined>) {
  const origin = z.url({ protocol: /^https?$/ }).safeParse(env.PUBLIC_ORIGIN)
  if (!origin.success) throw new Error('Invalid web PUBLIC_ORIGIN')
  const url = new URL(origin.data)
  if (
    url.origin !== origin.data ||
    url.protocol !== 'http:' ||
    !['localhost', '127.0.0.1'].includes(url.hostname) ||
    !url.port ||
    Number(url.port) < 1
  ) {
    throw new Error('Expected a loopback PUBLIC_ORIGIN with an explicit development port')
  }
  return { host: url.hostname, port: Number(url.port) }
}
