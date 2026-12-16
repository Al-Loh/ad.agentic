# Phase 1 · Build a secure local foundation

[Progress](../../PROGRESS.md) · [Docs map](../index.md) · [Roadmap](../../ROADMAP.md) · [Setup](../ops/setup.md) · [Ticket rules](../../ROADMAP.md#how-to-use-the-tickets)

**Reads** [Local setup](../ops/setup.md) · [Engineering](../specs/engineering.md) · [UI/UX](../specs/ui-ux.md)

**Start at 1.01.** One developer can follow the numbered order. Phase 0 runs in parallel. Use the [local setup checklist](../ops/setup.md) as the command contract and [engineering design](../specs/engineering.md) for the security rules. Keep external integrations mocked. No live provider calls, checkout or store writes belong here.

## Workspace and tooling

### 1.01 Scaffold the workspace

**Needs** None  
**Work area** Root manifests, pnpm-workspace.yaml, tsconfig, `apps/*` and `packages/*`

Follow the [one-time pnpm commands](../ops/setup.md#one-time-project-creation). Run the official Vite and Fastify TypeScript generators through `pnpm create`. Use `pnpm init` for the root, worker and four shared packages, and `pnpm config` for `pnpm-workspace.yaml`. Never handwrite starter files, manifests or lockfiles as a fallback. Preserve any existing work, troubleshoot failed commands, record the generator commands and versions used, and limit follow-up edits to project-specific configuration and code.

Pin a compatible Node LTS and exact pnpm version. Adapt generated scripts to pnpm. Add strict TypeScript, workspace references, minimal buildable entry points, ignore rules and README. Provide root build and typecheck scripts. Generate one root lockfile with pnpm. Leave database access, auth and product features for later tickets. Avoid bundling credentials or private notes.

- [x] **Verify** · `pnpm -r list --depth -1` shows the private root, three apps and four private shared packages. From an empty dependency cache a clean checkout installs with the frozen lockfile, typechecks and builds. No app needs a production credential.
  - **16 December 2026** · Node.js 26.15.0 LTS, pnpm 12.28.0, TypeScript 7.0.2. Used the [one-time commands](../ops/setup.md#one-time-project-creation) including `pnpm init --bare --no-init-package-manager`, `pnpm config set --location=project --json packages '["apps/*","packages/*"]'`, `pnpm pkg` and `pnpm exec tsc --init` for missing configs.
  - `pnpm create vite@9.4.1 apps/web --template react-ts --no-interactive` and `pnpm --dir apps create fastify@5.0.0 api --lang=ts` produced the React and Fastify starters. The sandbox blocked Fastify CLI 7.4.1 during its internal initialization. Preserved the partial output outside the repo and reran the same generator in an empty destination.
  - `pnpm install` generated the single root lockfile. In a disposable checkout with the ticket files and empty home, cache and store, `pnpm install --frozen-lockfile --store-dir <empty-store>` downloaded 159 packages, reused zero and preserved the lockfile checksum. `pnpm -r list --depth -1` showed all eight private entries. `pnpm typecheck` and `pnpm build` passed without credentials.
  - Checked strict mode with `pnpm exec tsc --showConfig`, compared manifests and project references, and verified Node resolution for all seven projects. A temporary web import probe accepted contracts and rejected db, domain and adapters (TS2882). A null assignment failed strict checking (TS2322). Removed the probe and reran typecheck and build successfully.
  - `pnpm --dir apps/web lint` passed with zero warnings or errors. `pnpm --dir apps/api test` passed all three starter tests. The web and API dev servers and compiled API returned HTTP 200 on loopback. `pnpm --dir apps/worker start` exited cleanly without running jobs.

### 1.02 Make developer setup repeatable

**Needs** [1.01](01-foundation.md#101-scaffold-the-workspace)  
**Work area** Root scripts, CI workflow, config templates and tests

Add Biome, Vitest, dependency boundary checks, a typed config loader per process and `pnpm setup:local`. Generate missing local secrets safely. Wire typecheck, lint, test and build into CI now. Extend checks as each service lands.

- [x] **Verify** · Running setup twice preserves local changes. Missing required production values fail without disclosing them. Test a forbidden frontend import and an explicit any. All initial checks pass.
  - **16 December 2026** · Added Biome 2.6.11, Vitest 5.1.2 and Zod 4.6.7. In a clean copy without local config, `pnpm install --offline --frozen-lockfile` using the populated store, `pnpm typecheck`, `pnpm lint`, `pnpm test` and `pnpm build` passed. The [GitHub Actions workflow](../../.github/workflows/ci.yml) runs the same checks with a frozen install. Hosted execution awaits a push.
  - Ran `pnpm setup:local` twice in a disposable workspace. Custom ports, comments and both generated keys remained byte-identical. All three ignored files had mode `0600`. Setup printed addresses without secrets and returned exit 1 for a busy port. The web and API dev commands returned HTTP 200 on custom loopback ports. `pnpm --dir apps/worker dev` ran in mock mode.
  - Production `pnpm --dir apps/api start` and `pnpm --dir apps/worker start` each failed with missing or malformed required secrets. Output named the invalid field without either test value. A web build with injected test markers contained none of them.
  - `pnpm check:boundaries` passed and rejected temporary probes for a web import of `@ad-agentic/db`, relative cross-package imports, Node modules in the browser, HTTP in domain code and explicit `any`. `pnpm test` passed 12 tests in 7 files. `pnpm --dir apps/api test` passed all 5 API tests with 100% statement, branch, function and line coverage. `pnpm --dir apps/web lint` passed.

### 1.03 Start isolated local services

**Needs** [1.02](01-foundation.md#102-make-developer-setup-repeatable)  
**Work area** Compose file, health checks and test harness

Add supported PostgreSQL, a private S3-compatible local store and a mail capture service. Bind development ports to loopback. Separate development and test data, and document persistence and safe shutdown.

- [ ] **Verify** · The Compose startup command in Setup works twice. Isolated test fixtures leave development data untouched and tests refuse production addresses.

### 1.04 Add migrations and tenant transactions

**Needs** [1.03](01-foundation.md#103-start-isolated-local-services)  
**Work area** packages/db, migration runner and PostgreSQL integration tests

Define the `pnpm db:migrate` command, migrations and application roles, workspace roots, composite tenant key conventions and withTenantTx. Set transaction-local workspace context. Keep runtime roles separate from schema owners. Include an isolated migration path for tests.

- [ ] **Verify** · Apply migrations to an empty database and upgrade a prior fixture. Missing tenant context denies access. Rollback and pooled connection reuse never carry workspace A into B.

## API and application shell

### 1.05 Define HTTP contracts

**Needs** [1.02](01-foundation.md#102-make-developer-setup-repeatable)  
**Work area** packages/contracts, packages/domain and apps/api

Create Fastify startup, health endpoint, shared Zod schemas, standard error mapping and generated OpenAPI. Add `pnpm openapi:check` to CI. Give request logs safe correlation IDs.

- [ ] **Verify** · Fastify inject tests cover health, invalid input, redaction and a structured API 404. A schema change without regenerated output fails CI.

### 1.06 Build the public and app shells

**Needs** [1.05](01-foundation.md#105-define-http-contracts)  
**Work area** apps/web, route layouts, shared UI and prerender build

Extend the existing React and Vite starter with Router, Query, Tailwind and shadcn/ui. Prerender home and pricing. Use separate public and app layouts. Start with the [UI spec](../specs/ui-ux.md) sidebar switcher and header bell. Collapse navigation below 1024px and stack editors below 768px. Add accessible text colors, theme controls, keyboard focus, tabular numbers and automatic direction.

- [ ] **Verify** · Public HTML contains metadata and content without JS. A private deep link renders the app shell with no data leak. Test mobile, keyboard, RTL, contrast and missing pages.

### 1.07 Start the worker and local stack

**Needs** [1.04](01-foundation.md#104-add-migrations-and-tenant-transactions), [1.05](01-foundation.md#105-define-http-contracts), [1.06](01-foundation.md#106-build-the-public-and-app-shells)  
**Work area** apps/worker, API and root dev script

Start pg-boss with least-privilege roles and explicit schema initialization. Add readiness, bounded concurrency, drain on shutdown and a `pnpm dev` command starting all apps. Proxy local API requests through Vite.

- [ ] **Verify** · One command starts all apps, a test job completes and shutdown drains work. Database unavailability results in a clear readiness failure.

## Identity and access

### 1.08 Connect Better Auth

**Needs** [1.04](01-foundation.md#104-add-migrations-and-tenant-transactions), [1.05](01-foundation.md#105-define-http-contracts), [1.07](01-foundation.md#107-start-the-worker-and-local-stack)  
**Work area** apps/api/auth, packages/db and apps/web auth screens

Mount Better Auth under /api/auth. Use a local capture transport for account messages until the notification worker is ready. Review generated identity migrations. Implement signup, verification, login, logout, revoke-all, recovery and MFA through the local inbox. Enforce origin, cookie, CSRF and rate-limit policies.

- [ ] **Verify** · A verified user signs in and signs out. Replayed recovery links, revoked sessions and unauthorized origins fail. No provider secrets reach the browser.

### 1.09 Create and switch workspaces

**Needs** [1.08](01-foundation.md#108-connect-better-auth)  
**Work area** packages/domain/workspaces, db, API and web

Create an owner membership atomically. Allow a signed-in user to discover only their memberships through a narrow lookup. Derive request context from verified membership. Model workspace ownership separately from future Agency funding.

- [ ] **Verify** · Two independent users see only their workspaces. A shared member can switch without stale cached data. Reject forged selectors and stale sessions. Enforce one owner.

### 1.10 Apply roles and invitations

**Needs** [1.09](01-foundation.md#109-create-and-switch-workspaces)  
**Work area** Workspaces, invitation routes and team settings

Implement the role matrix, recent MFA checks, ownership transfer and hashed expiring invitations. Lock an entitlement row even for trial workspaces. Count pending invites once. Revalidate membership and capacity at acceptance.

- [ ] **Verify** · Race for the final seat and accept only one invite. Reject email mismatch, privilege escalation, expired invites and removal of the last owner. Removed members immediately lose access.

## Durable work and private media

### 1.11 Record events and dispatch durable jobs

**Needs** [1.07](01-foundation.md#107-start-the-worker-and-local-stack), [1.09](01-foundation.md#109-create-and-switch-workspaces)  
**Work area** packages/db, domain job states and worker relay

Write command result, audit event, logical job and outbox entry in one tenant transaction. Relay to pg-boss using stable IDs. Resolve job tenant from trusted records and recheck authorization. Add bounded retries, quarantine and reconciliation for unknown outcomes.

- [ ] **Verify** · Rollback produces no job. Simulated crashes before enqueue, after enqueue and after dispatch preserve one logical result. A mismatched workspace cannot claim the job.

### 1.12 Protect credentials and incoming events

**Needs** [1.11](01-foundation.md#111-record-events-and-dispatch-durable-jobs)  
**Work area** API and worker composition roots, adapters and db

Add credential envelopes bound to workspace, purpose and version. API can encrypt and worker can decrypt at call time. Verify raw webhook signatures before parsing. Map verified installation identities to a tenant and persist an inbox entry before acknowledging.

- [ ] **Verify** · Reject invalid signatures, cross-tenant envelopes and revoked keys. Duplicate events process once. Logs, error responses, browser bundles and queue payloads contain no secrets.

### 1.13 Quarantine and promote uploads

**Needs** [1.11](01-foundation.md#111-record-events-and-dispatch-durable-jobs), [1.12](01-foundation.md#112-protect-credentials-and-incoming-events)  
**Work area** StoragePort, local storage adapter, upload routes and worker

Enforce role, byte and pixel limits before processing. Validate actual media type in isolation. Promote the verified bytes to a distinct immutable private key. Track checksum and ownership. Add expiry and orphan cleanup.

- [ ] **Verify** · A reused upload URL cannot alter approved bytes. Oversized, invalid and cross-tenant requests fail. Expired links stop working and referenced media survives cleanup.

## Credits and approvals

### 1.14 Create plans, wallets and grants

**Needs** [1.10](01-foundation.md#110-apply-roles-and-invitations), [1.11](01-foundation.md#111-record-events-and-dispatch-durable-jobs)  
**Work area** packages/domain/billing, db and server-side fixtures

Version plan, entitlement and rate records. Store integer credits, money in minor units and append-only ledger entries. Issue the 50-credit, seven-day verified trial exactly once. Track monthly and pack grants separately. Use a controllable test clock.

- [ ] **Verify** · Repeated verification and workspace creation do not mint extra trials. Expired grants are unavailable. Trial expiry creates no invoice or charge. Only authorized members see billing details.

### 1.15 Reserve and settle credits

**Needs** [1.14](01-foundation.md#114-create-plans-wallets-and-grants)  
**Work area** Wallet, hold transitions, outbox and worker

Atomically reserve against earliest-expiring grants under a wallet lock. Pin each child hold to its job. Capture once on delivery. Release on definitive failure, reconcile timeouts and enforce budgets. Define the single free mask retry on the parent. Use the same hold for a withheld result, release on definitive failure or expiry and prevent any second debit if the original was already charged.

- [ ] **Verify** · Race two jobs for the final credits, replay capture and race two retry claims. No overspend or second free retry. A failed child releases only its hold. Expired units never gain a fresh lifetime.

### 1.16 Add reusable approvals

**Needs** [1.10](01-foundation.md#110-apply-roles-and-invitations), [1.11](01-foundation.md#111-record-events-and-dispatch-durable-jobs), [1.13](01-foundation.md#113-quarantine-and-promote-uploads)  
**Work area** Domain approvals, immutable revisions, API and mock dispatch

Bind approvals to workspace, action, destination, ordered content, actual media hashes and revision. Allow solo owner approval. Invalidate stale approvals. Recheck authority, subscription, credential scope and digest at worker dispatch.

- [ ] **Verify** · A changed caption, reordered media, replaced image or removed approver blocks dispatch. Two clicks produce one action. An approval for one channel cannot authorize another.

## Operations and verification

### 1.17 Deliver notifications

**Needs** [1.10](01-foundation.md#110-apply-roles-and-invitations), [1.11](01-foundation.md#111-record-events-and-dispatch-durable-jobs)  
**Work area** Notifications module, EmailPort, worker and web

Implement in-app unread counts, preferences, local email adapter, review requests and failure alerts. Deduplicate bursts. Recheck membership at delivery and omit sensitive comment content.

- [ ] **Verify** · An eligible recipient sees one notification per event. Opt-outs suppress optional email. A removed member receives no protected links or information.

### 1.18 Prepare operational controls

**Needs** [1.11](01-foundation.md#111-record-events-and-dispatch-durable-jobs), [1.12](01-foundation.md#112-protect-credentials-and-incoming-events), [1.15](01-foundation.md#115-reserve-and-settle-credits)  
**Work area** Restricted operator commands, logs, metrics and runbooks

Show safe job and ledger details by opaque ID. Add audited compensation, pause switches, spend ceilings and reconciliation procedures. Include worker backlog, disk, failed webhook and anomalous cost alerts. Keep access time-limited.

- [ ] **Verify** · An authorized operator can resolve a simulated stuck job and record one adjustment. Unauthorized commands fail. Replaying a command or restoring a backup cannot trigger duplicate effects.

### 1.19 Implement retention and account closure

**Needs** [1.13](01-foundation.md#113-quarantine-and-promote-uploads), [1.17](01-foundation.md#117-deliver-notifications), [1.18](01-foundation.md#118-prepare-operational-controls)  
**Work area** Workspace lifecycle, privacy jobs, db and storage

Define authenticated export, disconnection, deletion and backup expiry. Revoke sessions and credentials, cancel pending work and respect financial retention. Track deletion acknowledgements and reapply deletions after restore.

- [ ] **Verify** · Closing one workspace revokes only its access. No new jobs run for it. Verify export isolation, shared asset reference checks and post-restore deletion using fixtures.

### 1.20 Verify a clean installation

**Needs** [1.06](01-foundation.md#106-build-the-public-and-app-shells), [1.15](01-foundation.md#115-reserve-and-settle-credits), [1.16](01-foundation.md#116-add-reusable-approvals), [1.17](01-foundation.md#117-deliver-notifications), [1.18](01-foundation.md#118-prepare-operational-controls), [1.19](01-foundation.md#119-implement-retention-and-account-closure)  
**Work area** CI, Playwright, README and staging configuration

Add the `pnpm test:e2e` wrapper, supported browser runner and production-like routing checks. Rehearse a clean local install and mock-only deployment. Document ownership of releases, rollback and secrets. Connect the external staging host only when provisioned.

- [ ] **Verify** · All [checks](../ops/setup.md#5-verify-a-working-local-installation) pass from the pinned lockfile. Verify login, isolation, private upload and mock job recovery in a browser. Record which external checks are still pending.

## Exit check

A fresh checkout can run a verified, isolated two-workspace workflow with no live credentials. Save the CI run and local setup notes. Complete the [staging drill](../ops/release.md) before inviting external pilots. Continue to [Studio](02-studio.md) for the first product demo.

[Next phase → Studio](02-studio.md)
