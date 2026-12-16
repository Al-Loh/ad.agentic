# ad.agentic

This repository contains the local TypeScript workspace for ad.agentic. The web
app renders a development page, the API serves Fastify's starter routes, and
the worker exits without starting any jobs. Setup generates local credentials.
No external accounts or containers are required.

## Install and verify

Use Node.js **26.15.0** LTS (`.node-version`) and pnpm **12.28.0**
(`packageManager` in `package.json`). From the repository root, run

```sh
pnpm install --frozen-lockfile
pnpm setup:local
pnpm -r list --depth -1
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

The list should contain eight private projects including the root. TypeScript
checks the project references, including the API tests, and generates declarations
for dependent projects. The build writes each project's output to its own
ignored `dist/` directory. Commit dependency changes with the root `pnpm-lock.yaml`.

GitHub Actions runs the frozen install, typecheck, lint, tests and build on
pushes and pull requests. Those checks work without local configuration.

## Local configuration

`pnpm setup:local` reads the [templates](config/), appends missing settings
and checks five loopback ports. It preserves existing nonempty values and
comments. Run it before starting services. If a port is busy, stop the other
process or edit the corresponding setting in the root `.env.local` and rerun
setup. The inbox, PostgreSQL and storage ports are reserved for ticket 1.03.

| Ignored file | Contents |
| --- | --- |
| `.env.local` | Public origin, service ports and `INTEGRATION_MODE=mock` |
| `apps/api/.env.local` | Generated `BETTER_AUTH_SECRET` |
| `apps/worker/.env.local` | Independent `WORKER_ENCRYPTION_KEY` |

These files are owner-only. Keep secrets out of the shared file. Vite reads
the public origin for its dev server and disables automatic environment
exposure to the browser. Production builds use same-origin browser paths.
Live integrations are disabled.

## Local commands

| Command | Result |
| --- | --- |
| `pnpm --dir apps/web dev` | Start Vite at [localhost:5173](http://localhost:5173) by default |
| `pnpm --dir apps/api dev` | Watch the API and serve the [starter route](http://127.0.0.1:3000/) on loopback |
| `pnpm --dir apps/worker dev` | Build and run the worker once with local config |
| `pnpm --dir apps/web lint` | Run Biome on the web project |
| `pnpm --dir apps/api test` | Run the API tests with Vitest coverage |
| `pnpm check:boundaries` | Check dependency declarations and lint app and package imports |

Run the servers in separate terminals and stop each with Ctrl+C.

The API and worker `start` commands expect configuration in the process
environment. In production, set `NODE_ENV=production` and supply the API
with an HTTPS `PUBLIC_ORIGIN` and an independent `BETTER_AUTH_SECRET`
of at least 32 characters. Supply only the worker with its 32-byte
`WORKER_ENCRYPTION_KEY` encoded as unpadded base64url. Use separate secrets
for each environment. Local setup refuses production mode.

## Workspace boundaries

The browser can import only `@ad-agentic/contracts` from the workspace.
The four private packages expose empty entry points until their implementation
tickets land. Their allowed internal dependencies are defined in the
[handbook](AGENTS.md#3-monorepo-layout--import-boundaries). The API and worker
compose the server packages.

`pnpm lint` checks the workspace manifests and runs Biome on source and
configuration files. Imports must use declared dependencies and public
package entry points. Explicit `any` fails the check.

See the [setup guide](docs/ops/setup.md) for the original generator commands
and [progress](PROGRESS.md) for the next ticket. Keep local configuration and
secrets out of Git.
