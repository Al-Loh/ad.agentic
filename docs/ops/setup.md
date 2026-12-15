# Setup guide

[Development roadmap](../../ROADMAP.md) · [External accounts](services.md) · [Staging and launch](release.md) · [Agent handoff](../../PROGRESS.md)

**Start here.** The repo currently contains planning documents. There is no application to install yet. The first local demo uses simulated providers, a local database and a local email inbox. No paid accounts, customer keys, domain or VPS are needed to build it.

## 1. What needs doing now?

| Status | Who | Action | Ready when |
| --- | --- | --- | --- |
| Verified | Developer | Check the laptop tools below | All six commands print versions |
| Baseline | Developer or coding agent | Start from the planning documents on `main` | The checkout contains the handbook, progress table, roadmap, setup guides and specs |
| Open | Developer or coding agent | Begin [1.01 · Scaffold the workspace](../tasks/01-foundation.md#101-scaffold-the-workspace) | A clean install and build work with the pinned tools |
| In parallel | Founder | Start [Phase 0](../tasks/00-validation.md) with merchant interviews and eligibility checks | A short decision record lists evidence, blockers and fallbacks |
| Later | Founder and developer | Create [test service accounts](services.md) as their milestones approach | Each integration passes its own readiness check |

**Start Phase 1.** Read the [handbook](../../AGENTS.md) and [progress table](../../PROGRESS.md). Check the current branch and working tree before editing. From a fresh checkout of the planning baseline on `main`, run `git switch -c phase-1/foundation` once. If the branch already exists, resume it with `git switch phase-1/foundation`. Preserve existing user changes. Follow the [ticket completion order](../../AGENTS.md#ticket-completion-order) for each implementation commit.

## 2. Check the laptop

Run these from the repository root. The table shows the read-only checks made on the current CachyOS machine.

| Command | Observed | Purpose |
| --- | --- | --- |
| `git --version` | 2.56.1 | Source control |
| `node --version` | 26.15.0 | Runtime for API, worker and build tools |
| `pnpm --version` | 12.28.0 | Workspace package manager |
| `docker --version` | 29.10.2 | Local containers |
| `docker compose version` | 5.8.1 | Start the local services together |
| `docker info --format '{{.ServerVersion}}'` | 29.10.2 | Confirms that the Docker daemon responds |

No reinstall is needed here. On another machine, install [Git](https://git-scm.com/downloads), [Node.js LTS](https://nodejs.org/en/about/previous-releases), [pnpm](https://pnpm.io/installation) and [Docker with Compose](https://docs.docker.com/compose/install/) using the instructions for that OS. After ticket 1.01, follow the repo pins. Use pnpm for all project dependencies.

If Docker reports permission denied, test the same read-only command in your regular terminal. It worked outside the agent sandbox here. On Linux, check whether the daemon is running with `systemctl status docker` if using the system service. Follow [Docker's Linux permissions guidance](https://docs.docker.com/engine/install/linux-postinstall/) before changing access. Docker group access grants root-level privileges. Keep the socket restricted.

### One-time project creation

**For the developer implementing [ticket 1.01](../tasks/01-foundation.md#101-scaffold-the-workspace) only.** Run these commands once from the repository root in Bash. Check that `package.json`, `pnpm-workspace.yaml`, `pnpm-lock.yaml` and the seven destination folders are absent. If setup has already started, inspect what exists and resume only the missing steps. After the initial scaffold is committed, everyone uses [local startup](#3-local-startup-after-the-foundation-tickets).

| Part | What creates it |
| --- | --- |
| Root and workspace | [pnpm init](https://pnpm.io/cli/init) creates the manifest. [pnpm config](https://pnpm.io/cli/config) writes `pnpm-workspace.yaml` |
| `apps/web` | [Vite's React TypeScript starter](https://vite.dev/guide/#scaffolding-your-first-vite-project) via [pnpm create](https://pnpm.io/cli/create) |
| `apps/api` | [Fastify's starter](https://github.com/fastify/create-fastify) with the [TypeScript option](https://github.com/fastify/fastify-cli#generate) |
| `apps/worker` and `packages/*` | `pnpm init` creates each package manifest. These packages have no web server or UI starter |

**Generate the workspace.** This sequence pins the installed pnpm version at the root and marks every package private. The two generator versions below were tested with pnpm 12.28.0. Registry access is needed on the first run.

```bash
(
  set -e
  pnpm init --bare --no-init-package-manager
  pnpm pkg set name=ad.agentic packageManager="pnpm@$(pnpm --version)"
  pnpm pkg set --json private=true
  pnpm config set --location=project --json packages '["apps/*","packages/*"]'

  mkdir -p apps/worker packages/contracts packages/db packages/domain packages/adapters
  pnpm create vite@9.4.1 apps/web --template react-ts --no-interactive
  pnpm --dir apps create fastify@5.0.0 api --lang=ts

  for project in apps/worker packages/contracts packages/db packages/domain packages/adapters
  do
    pnpm --dir "$project" init --bare --no-init-package-manager
  done

  for project in apps/web apps/api apps/worker packages/contracts packages/db packages/domain packages/adapters
  do
    pnpm --dir "$project" pkg set name="@ad-agentic/${project##*/}"
    pnpm --dir "$project" pkg set --json private=true
  done
  pnpm -r list --depth -1
)
```

**Check the result.** Expect eight private entries including the root, three apps and four shared packages. Confirm that Vite generated `apps/web/src/main.tsx` and Fastify generated `apps/api/src/app.ts`. If generation fails, fix the command and resume from that step. Never overwrite a populated folder or recreate the starter by hand.

**Finish ticket 1.01.** Keep the generated base. Use `pnpm pkg` for script changes, `pnpm add` and `pnpm remove` for dependencies, and `pnpm exec tsc --init` where a TypeScript config is missing after installing TypeScript. Replace Fastify's sample npm commands with pnpm equivalents. Align TypeScript settings, build scripts and package references. Run `pnpm install` at the root to generate the shared lockfile before testing a clean install with `--frozen-lockfile`.

## 3. Local startup after the foundation tickets

> **Future command checklist.** The scripts and Compose services below are deliverables for Phase 1. Wait for the listed tickets before using these commands. The application will stay local unless you explicitly configure a different environment.

| Order | From ticket | Command | Expected result |
| --- | --- | --- | --- |
| 1 | [1.01](../tasks/01-foundation.md#101-scaffold-the-workspace) | `pnpm install --frozen-lockfile` | All workspaces install from the checked-in lockfile |
| 2 | [1.02](../tasks/01-foundation.md#102-make-developer-setup-repeatable) | `pnpm setup:local` | Creates missing ignored local config, prints service addresses and checks ports |
| 3 | [1.03](../tasks/01-foundation.md#103-start-isolated-local-services) | `docker compose up -d --wait` | Local PostgreSQL, email capture and private object storage report healthy |
| 4 | [1.04](../tasks/01-foundation.md#104-add-migrations-and-tenant-transactions) | `pnpm db:migrate` | Applies reviewed migrations to the local development database |
| 5 | [1.07](../tasks/01-foundation.md#107-start-the-worker-and-local-stack) | `pnpm dev` | Starts web, API and worker in the foreground |
| 6 | [1.20](../tasks/01-foundation.md#120-verify-a-clean-installation) | `pnpm test:e2e` | Runs isolated browser checks using the documented test environment |

**Daily use.** Once installed, start the local services, apply any new migrations and run `pnpm dev`. Open the web address shown in the terminal. Press Ctrl+C to stop the apps and run `docker compose stop` to pause the services while retaining local data.

**Suggested local addresses** are configurable defaults for the foundation tasks. Bind host ports to loopback. Use the browser-facing web origin for cookies and callbacks.

| Service | Local address | What to do |
| --- | --- | --- |
| React frontend | `http://localhost:5173` | Use the app. The dev server forwards `/api/*` to Fastify |
| Fastify | `http://localhost:3000/health` | Check that the API is running |
| Development inbox | `http://localhost:8025` | Open verification, invite and reset emails locally |
| PostgreSQL | `localhost:5432` | Use separate development and test databases and roles |
| Local object storage | `http://localhost:9000` | Private uploads and downloads via temporary grants |
| Worker | No public listener | Check the terminal for readiness and job results |

CachyOS is outside the [official Playwright Linux list](https://playwright.dev/docs/intro#system-requirements). Provide a [version-matched Playwright test container](https://playwright.dev/docs/docker) or supported Linux CI runner so browser tests are reproducible.

## 4. Configuration checklist for the developer

- [ ] Publish a placeholder-only configuration template. The local setup command generates missing random credentials without printing them, preserves existing settings and defaults to mock integrations.
- [ ] Give the web app the public origin and safe feature flags only. Use same-origin API paths. Keep all secrets out of browser builds.
- [ ] Configure Fastify's [Better Auth secret](https://better-auth.com/docs/installation), trusted origin, local database role and verification email transport. Generate a separate high-entropy secret for each environment and keep it stable across restarts.
- [ ] Give migrations their own role. Give the API and worker restricted database roles. Use an isolated test database and reject tests pointed at a shared or production database.
- [ ] Configure private quarantine and approved asset storage. Use test-only encryption material locally. Keep customer credential decryption in the worker.
- [ ] Keep AI, store, billing and social adapters mocked by default. Local jobs must work offline after dependencies and container images are available. Use fake email delivery and test fixtures.
- [ ] Document the real commands and ports in the project README as each ticket lands. Update this guide if the implementation differs.

## 5. Verify a working local installation

Once implemented, run the checks below from the repo root. The test harness should migrate its own disposable database.

```sh
pnpm typecheck
pnpm lint
pnpm test
pnpm openapi:check
pnpm build
pnpm test:e2e
```

The [first product demo](../tasks/02-studio.md#204-demonstrate-one-complete-image-edit) adds a visible check. Sign up, verify in the local inbox, create a workspace and product, upload a test photo, confirm an eight-credit mock edit and download it. The balance moves from 50 to 42 once. A repeat delivery must leave it at 42. A different workspace must be denied access.

| Symptom | First check |
| --- | --- |
| Missing manifest or script | Check which ticket has shipped and that the terminal is at the repo root |
| Port already in use | Inspect `docker compose ps`, then change the local override and corresponding callback origin together |
| No email | Check the local inbox and email job status before checking external delivery |
| Job stuck | Check worker readiness, migration status and the redacted job ID. Reconcile before replaying |
| Login loops | Use the same origin consistently and check proxy routing and cookie configuration |
| Tests need a third-party key | Stop and correct mock wiring. A real key is unnecessary for this suite |
