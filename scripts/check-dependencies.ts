import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, isAbsolute, join, relative, resolve, sep } from 'node:path'

// Biome checks source imports against each manifest. Check manifests and cross-package relative escapes here.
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

const allowedExternalByProject: Partial<Record<string, readonly string[]>> = {
  'packages/contracts': ['zod', 'vitest', 'typescript'],
  'packages/domain': ['drizzle-orm', 'zod', '@types/node', 'vitest', 'typescript'],
}

const forbiddenWebPackages = new Set([
  'fastify',
  'drizzle-orm',
  'pg',
  'pg-boss',
  'sharp',
  'better-auth',
  '@types/node',
])

const sourceExtensions = /\.(?:[cm]?[jt]s|[jt]sx)$/
const ignoredDirs = new Set(['node_modules', 'dist', 'coverage'])

type Manifest = Partial<
  Record<
    'dependencies' | 'devDependencies' | 'optionalDependencies' | 'peerDependencies',
    Record<string, string>
  >
>

export function checkDependencies(project: string, manifest: Manifest) {
  const problems: string[] = []
  if (!(project in allowed)) return [`${project} (undeclared workspace project)`]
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
        continue
      }
      const externalAllowlist = allowedExternalByProject[project]
      if (externalAllowlist && !externalAllowlist.includes(name)) {
        problems.push(name)
      } else if (
        project === 'apps/web' &&
        (forbiddenWebPackages.has(name) || name.startsWith('@fastify/'))
      ) {
        problems.push(name)
      }
    }
  }
  return problems
}

function stripComments(source: string) {
  let out = ''
  let i = 0
  while (i < source.length) {
    const ch = source[i]
    const next = source[i + 1]
    if (ch === "'" || ch === '"' || ch === '`') {
      const quote = ch
      out += ch
      i += 1
      while (i < source.length) {
        const current = source[i]
        out += current
        i += 1
        if (current === '\\' && i < source.length) {
          out += source[i]
          i += 1
          continue
        }
        if (current === quote) break
      }
      continue
    }
    if (ch === '/' && next === '/') {
      i += 2
      while (i < source.length && source[i] !== '\n') i += 1
      continue
    }
    if (ch === '/' && next === '*') {
      i += 2
      while (i < source.length && !(source[i] === '*' && source[i + 1] === '/')) i += 1
      i += 2
      out += ' '
      continue
    }
    out += ch
    i += 1
  }
  return out
}

export function extractRelativeSpecifiers(source: string) {
  const cleaned = stripComments(source)
  const specifiers: string[] = []
  const pattern =
    /(?:(?:^|[;\n\r])\s*(?:import\s+(?:type\s+)?(?:[\w$*{},\s]+?\s+from\s+)?|export\s+(?:type\s+)?[\w$*{},\s]+?\s+from\s+)|(?:import|require)\s*\(\s*)(['"])(\.[^'"\n\r]+)\1/g
  for (const match of cleaned.matchAll(pattern)) {
    const specifier = match[2]
    if (specifier) specifiers.push(specifier)
  }
  return specifiers
}

function collectSourceFiles(dir: string): string[] {
  const files: string[] = []
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (ignoredDirs.has(entry.name)) continue
    const fullPath = join(dir, entry.name)
    if (entry.isDirectory()) {
      files.push(...collectSourceFiles(fullPath))
    } else if (entry.isFile() && sourceExtensions.test(entry.name)) {
      files.push(fullPath)
    }
  }
  return files
}

export function checkRelativeImports(root: string, project: string) {
  const projectRoot = resolve(root, project)
  const problems: string[] = []
  for (const file of collectSourceFiles(projectRoot)) {
    const source = readFileSync(file, 'utf8')
    for (const specifier of extractRelativeSpecifiers(source)) {
      const target = resolve(dirname(file), specifier)
      const rel = relative(projectRoot, target)
      if (rel === '..' || rel.startsWith(`..${sep}`) || isAbsolute(rel)) {
        problems.push(`${relative(root, file)} -> ${specifier}`)
      }
    }
  }
  return problems
}

export function discoverWorkspaceProjects(root: string) {
  const projects: string[] = []
  for (const group of ['apps', 'packages']) {
    const groupDir = join(root, group)
    if (!existsSync(groupDir)) continue
    for (const entry of readdirSync(groupDir, { withFileTypes: true })) {
      if (entry.isDirectory()) projects.push(`${group}/${entry.name}`)
    }
  }
  return projects.sort()
}

if (import.meta.main) {
  const root = process.cwd()
  const projects = [...new Set([...Object.keys(allowed), ...discoverWorkspaceProjects(root)])]
  for (const project of projects) {
    if (!(project in allowed)) {
      console.error(
        `Unexpected workspace project ${project}. Register its allowed boundaries in scripts/check-dependencies.ts.`,
      )
      process.exitCode = 1
      continue
    }
    const manifest: Manifest = JSON.parse(readFileSync(join(root, project, 'package.json'), 'utf8'))
    for (const name of checkDependencies(project, manifest)) {
      console.error(
        `${project} cannot depend on ${name} this way. Check the workspace boundaries in AGENTS.md.`,
      )
      process.exitCode = 1
    }
    for (const violation of checkRelativeImports(root, project)) {
      console.error(
        `${project} has a relative import escaping its package boundary: ${violation}. Use a declared workspace dependency instead.`,
      )
      process.exitCode = 1
    }
  }
}
