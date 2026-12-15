# Repository guidance & agent engineering handbook

## 1. Non-negotiable rules

- **Private founder notes:** `FOUNDER_NOTES.md` is maintained only by the founder. Exclude it from searches, context gathering, planning, commits and implementation. Do not read, edit or infer requirements from it unless the founder explicitly requests work on that file.
- **Offline & mocked by default:** Keep AI, commerce, billing, social and email integrations mocked/local unless an integration is explicitly authorized. Never make purchases, deploy to production, hit live customer stores or publish publicly without explicit founder approval.
- **No shortcuts on safety checks:** Never weaken TypeScript `strict` settings, Biome rules, import-boundary checks, RLS policies or test assertions to make a check pass.
- **Architecture changes** — Follow the agreed stack and boundaries. Before introducing a new framework, infrastructure service, major dependency or architectural pattern, explain the trade-offs and get founder approval.
- **Protect the plan** — Flag conflicts between the implementation and the agreed requirements, pricing, security invariants or roadmap scope. Discuss them with the founder before changing those decisions. Keep routine progress and verification records current.
- **Simplicity** — Choose the simplest maintainable solution that meets the current requirements. Avoid speculative features, unnecessary wrappers, premature abstractions, unrelated refactoring and optimizations without evidence.

---

## 2. Ticket workflow & Git conventions

- **Session startup** — Read this handbook and [PROGRESS.md](PROGRESS.md). Open the active ticket in `docs/tasks/`. Use the **Reads** links at the top of its phase file and the links in the ticket to find the relevant sections. See [docs/index.md](docs/index.md) for the full map.
- **Protect existing work** — Before editing, check the branch and Git status, including staged changes, with founder notes excluded. Preserve the user's staged, unstaged and untracked work. Never include unrelated changes in a commit, even if they were already staged.
- **Branches and scope** — Use a dedicated branch per phase or major feature. Only commit feature work directly to `main` when explicitly asked. Work on one ticket at a time. Check its **Needs** first and stay within its **Work area** plus supporting tests and docs.
- **Git safety** — Never stage or commit `FOUNDER_NOTES.md`, `.env*`, credentials, keys or real customer media. Never push, merge into `main`, or rewrite history (`reset --hard`, `rebase`, force-push) unless explicitly asked.

### Ticket completion order

1. Implement the ticket and its tests.
2. Run the [applicable checks](#6-definition-of-done--verification-gates) and the ticket's **Verify** case.
3. Record the commands, outcomes and relevant evidence beneath the ticket's checkbox in `docs/tasks/`.
4. Mark it complete only when every required check passes.
5. Update [PROGRESS.md](PROGRESS.md) with the active branch, completed ticket and next ticket.
6. Stage only the ticket's files or individual changes, including evidence and progress. Never use blanket staging. Review the staged diff and confirm exactly what the commit will include.
7. Automatically commit the verified work and its handoff together on the active feature branch. Use a focused message with the ticket ID. For a separately verified subtask, commit its evidence and progress with it and keep the parent ticket open until all checks pass.

**Blocked work** — If a required check fails or remains untested, leave the ticket open. Record the blocker, attempted fixes, remaining work and owner under the checkbox and update [PROGRESS.md](PROGRESS.md) before switching tasks. Continue independent work within scope. Never invent evidence or report an unrun check as passed.

---

## 3. Monorepo layout & import boundaries

Stack: **Node.js LTS · pnpm · TypeScript (strict, no `any`) · React + Vite + TanStack Router/Query + Tailwind + shadcn/ui · Fastify + Zod (`fastify-type-provider-zod`, `@fastify/swagger`) · Better Auth · PostgreSQL + Drizzle · `pg-boss` · `sharp` · Vitest + Playwright + Biome.**

```text
apps/
  web/        # React + Vite SPA + lightweight prerender for / and /pricing
  api/        # Standalone Fastify HTTP API + Better Auth (/api/auth) + OpenAPI (/api/v1)
  worker/     # Background worker (pg-boss consumers, sharp image compositing, provider calls)
packages/
  contracts/  # Single-source-of-truth Zod schemas, API DTOs, error codes, shared enums
  db/         # Drizzle schema, migrations, RLS helpers, withTenantTx()
  domain/     # Pure business rules, use-case handlers, TaskRegistry, Port interfaces, state machines
  adapters/   # Concrete external integrations (fal.ai, OpenAI, Meta, WooCommerce, Shopify, Stripe/Safepay, R2, Resend) + Mock*Adapters
```

**Strict dependency rules (never violate):**
- `packages/contracts` has no internal workspace dependencies.
- `apps/web` may import **only** `packages/contracts` — never `packages/db`, `packages/domain`, `packages/adapters`, or server secrets.
- `packages/db` may import `packages/contracts` only — never `packages/domain`, `packages/adapters`, or `apps/*`.
- `packages/domain` may import `packages/contracts` and `packages/db` (Drizzle schema, query helpers, and `withTenantTx`) — **never** Fastify, HTTP request/reply types, or concrete vendor SDKs.
- `packages/adapters` implements Port interfaces defined in `packages/domain` and may import `packages/contracts` and `packages/domain`.
- `apps/api` and `apps/worker` are the composition roots that wire concrete adapters into domain use-cases.

---

## 4. Golden security & financial invariants

- **Tenant isolation:** Every tenant table includes `workspace_id` with composite tenant FKs and PostgreSQL RLS. Always run tenant queries inside `withTenantTx(ctx, fn)` (`SET LOCAL app.workspace_id`). Never trust a `workspaceId` from a request body or webhook payload without server-side membership or signed installation verification.
- **No external calls in HTTP handlers:** Never invoke AI providers, Meta, Shopify, WooCommerce, or payment capture synchronously inside Fastify request handlers (except explicit OAuth callbacks / hosted checkout session creation). Enqueue via transactional outbox + `pg-boss` with an idempotency key.
- **Credit ledger integrity:** Never run a platform-funded AI job without first locking the wallet and creating an atomic credit hold tied to a unique `job_id`. Capture once on usable output; release on definitive failure; reconcile ambiguous timeouts before any retry. Enforce the 1-free-retry flagged-mask rule strictly server-side on the parent `generation_job`.
- **Explicit approvals only:** Live social publishes, live post edits/deletions, store write-backs, storefront visibility switches, and Magic Approval Links must bind to an exact revision digest. Any content edit invalidates pending approval. Re-verify role, plan, scopes, and digest immediately before worker dispatch.
- **Store safety:** Keep `price`, `stock`, `SKU`, and `URL` strictly read-only. Never guess replaced gallery slots when remote state changed. Protect SSRF on all merchant store URLs (HTTPS only, public IPs only, recheck DNS/redirects, no cross-origin credential forwarding).
- **Secrets & privacy:** Envelope-encrypt BYOK keys and OAuth tokens; only `apps/worker` may decrypt at call time. Never log credentials, raw customer prompts/photos, or private comment bodies. Better Auth owns identity/sessions/MFA only — our own domain tables own workspaces, roles, seats, and Agency `billing_accounts`.
- **AI guardrails:** No general chatbot. Only accept versioned task IDs registered in `TaskRegistry`. Always alpha-composite untouched original product pixels back over generated backgrounds when editing product photos. Never self-host non-commercial `FLUX [dev]` or Hugging Face `RMBG 2.0` (CC BY-NC) weights.

---

## 5. Required code patterns

1. **Vertical domain slices (`packages/domain/<module>`):** Group code by business domain (`workspaces`, `billing`, `catalog`, `studio`, `social`, `inbox`, `notifications`), keeping files cohesive and readable.
2. **Ports & Adapters:** All external vendors sit behind domain Port interfaces (`ImageProviderPort`, `TextProviderPort`, `CommerceStorePort`, `SocialChannelPort`, `BillingGatewayPort`, `StoragePort`, `EmailPort`) with matching `Mock*Adapter`s used in CI.
3. **Registry + Strategy (`TaskRegistry`):** Declare each versioned AI task (`bg_replace@v1`, `format_outpaint@v1`, `campaign_pack@v1`, etc.) with its Zod schemas, trusted prompt builder, credit quote calculator, safety checks, and compatible routes.
4. **Thin routes and pure business rules** — Fastify routes validate input with Zod, resolve auth and workspace context, call a domain handler and return JSON. Use-case handlers may coordinate database operations inside `withTenantTx`. Keep business rules independent of I/O so they can be tested with plain inputs.
5. **Finite state machines:** Enforce `PostStatus`, `JobStatus`, `ApprovalStatus`, and `HoldStatus` transitions through pure `assertTransition(from, to)` helpers.
6. **Typed domain errors:** Throw structured subclasses of `DomainError` (`InsufficientCreditsError`, `StaleRevisionError`, `PlanLimitExceededError`, `ApprovalDigestMismatchError`) mapped centrally in Fastify to consistent JSON error payloads.
7. **UI standards:** Follow [docs/specs/ui-ux.md](docs/specs/ui-ux.md) — no sidebar on logged-out routes, collapsible sidebar + slim utility header when logged in, Light-mode default + Dark toggle, `tabular-nums` for numbers/credits, and `dir="auto"` on all multilingual/Urdu text inputs and previews.

---

## 6. Definition of done & verification gates

Run all applicable checks currently wired in the repo (these commands roll out across Phase 1 in [docs/ops/setup.md](docs/ops/setup.md#5-verify-a-working-local-installation)) using `Mock*Adapter`s and an isolated test PostgreSQL database:

- `pnpm typecheck` — zero TypeScript errors across all workspaces (`strict: true`, no `any`).
- `pnpm lint` — zero Biome lint/format issues.
- `pnpm test` — Vitest unit + Fastify `inject()` integration tests pass; every new tenant endpoint or workflow **must** include:
  1. Happy-path test,
  2. Cross-tenant isolation / role-denial test, and
  3. Failure / idempotency / stale-revision test where applicable.
- `pnpm openapi:check` — OpenAPI spec regenerated from Zod routes with zero drift.
- `pnpm build` — all apps and packages compile cleanly.
- `pnpm test:e2e` — Playwright critical-flow checks (when touching UI/auth/end-to-end flows).
- **Migrations:** Confirm Drizzle migrations are reviewed and backward-compatible.

---

## 7. Documentation map

Start with [PROGRESS.md](PROGRESS.md) and [docs/index.md](docs/index.md). Read only the docs relevant to your active ticket:
- **Living state & TODOs:** [PROGRESS.md](PROGRESS.md) (active state & next ticket) · [ROADMAP.md](ROADMAP.md) (build order & release gates) · `docs/tasks/00..09*.md` (79 executable tickets).
- **Specs (`docs/specs/`):** [product.md](docs/specs/product.md) · [catalog.md](docs/specs/catalog.md) · [ui-ux.md](docs/specs/ui-ux.md) · [engineering.md](docs/specs/engineering.md) · [ai-providers.md](docs/specs/ai-providers.md) · [deployment.md](docs/specs/deployment.md).
- **Operations (`docs/ops/`):** [setup.md](docs/ops/setup.md) · [services.md](docs/ops/services.md) · [release.md](docs/ops/release.md).
- **Archive (`docs/archive/`):** [original-prompt.md](docs/archive/original-prompt.md) · [planning-review.md](docs/archive/planning-review.md) (historical; skip unless needed).
