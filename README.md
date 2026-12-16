# ad.agentic

This repository contains the local TypeScript workspace for ad.agentic. The web
app renders a development page, the API serves Fastify's starter routes, and
the worker exits without starting any jobs. No credentials, containers, or
external product services are required.

## Install and verify

Use Node.js **26.15.0** LTS (`.node-version`) and pnpm **12.28.0**
(`packageManager` in `package.json`). From the repository root, run

```sh
pnpm install --frozen-lockfile
pnpm -r list --depth -1
pnpm typecheck
pnpm build
```

The list should contain eight private projects including the root. TypeScript
checks the project references, including the API tests, and generates declarations
for dependent projects. The build writes each project's output to its own
ignored `dist/` directory. Commit dependency changes with the root `pnpm-lock.yaml`.

## Local commands

| Command | Result |
| --- | --- |
| `pnpm --dir apps/web dev` | Start Vite at [localhost:5173](http://localhost:5173) by default |
| `pnpm --dir apps/api dev` | Watch the API and serve the [starter route](http://127.0.0.1:3000/) on loopback |
| `pnpm --dir apps/worker start` | Run the compiled worker once after building |
| `pnpm --dir apps/web lint` | Run the web starter's lint checks |
| `pnpm --dir apps/api test` | Run the Fastify plugin and route tests locally |

Run the servers in separate terminals and stop each with Ctrl+C.

## Workspace boundaries

The browser can import only `@ad-agentic/contracts` from the workspace.
The four private packages expose empty entry points until their implementation
tickets land. Their allowed internal dependencies are defined in the
[handbook](AGENTS.md#3-monorepo-layout--import-boundaries). The API and worker
compose the server packages.

See the [setup guide](docs/ops/setup.md) for the original generator commands
and [progress](PROGRESS.md) for the next ticket. Keep local configuration and
secrets out of Git.
