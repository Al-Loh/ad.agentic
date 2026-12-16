import { readFileSync } from 'node:fs'

// Biome checks source imports against each manifest. Check the manifests themselves here.
const serverPackages = ['contracts', 'db', 'domain', 'adapters']
const allowed: Record<string, string[]> = {
  'apps/api': serverPackages,
  'apps/worker': serverPackages,
  'apps/web': ['contracts'],
  'packages/contracts': [],
  'packages/db': ['contracts'],
  'packages/domain': ['contracts', 'db'],
  'packages/adapters': ['contracts', 'domain'],
}

type Manifest = Partial<
  Record<
    'dependencies' | 'devDependencies' | 'optionalDependencies' | 'peerDependencies',
    Record<string, string>
  >
>

export function checkDependencies(project: string, manifest: Manifest) {
  const problems: string[] = []
  for (const group of [
    'dependencies',
    'devDependencies',
    'optionalDependencies',
    'peerDependencies',
  ] as const) {
    for (const [name, specifier] of Object.entries(manifest[group] ?? {})) {
      if (name.startsWith('@ad-agentic/') || /^(workspace|file|link):/.test(specifier)) {
        const internal = allowed[project]?.some((pkg) => name === `@ad-agentic/${pkg}`)
        if (!internal || specifier !== 'workspace:*') problems.push(name)
      } else if (
        project === 'packages/domain' &&
        !['drizzle-orm', 'zod', '@types/node', 'vitest', 'typescript'].includes(name)
      ) {
        // Domain code has no HTTP or vendor SDK dependencies.
        problems.push(name)
      }
    }
  }
  return problems
}

if (import.meta.main) {
  for (const project of Object.keys(allowed)) {
    const manifest: Manifest = JSON.parse(readFileSync(`${project}/package.json`, 'utf8'))
    for (const name of checkDependencies(project, manifest)) {
      console.error(
        `${project} cannot depend on ${name} this way. Check the workspace boundaries in AGENTS.md.`,
      )
      process.exitCode = 1
    }
  }
}
