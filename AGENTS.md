# AGENTS.md

ad.agentic is a multi-tenant SaaS "agent hub" for marketers: image generation and editing, task-scoped
writing agents, and publishing to Instagram/Facebook (Shopify later). Customers bring their own AI
provider keys (BYOK). Most code in this repo is written by AI agents and reviewed by one developer.

- Architecture, stack and decisions: `docs/architecture.md`
- Feature order: `ROADMAP.md`
- **Current work: `TODO.md` — read it at the start of every session.**

<!-- Keep this file under ~150 lines. Only add what an agent can't work out from the code. -->

## Commands

All commands run from the repo root. They are created in Feature 0; if one is missing or broken, fix it
or flag it — don't work around it.

| Task                     | Command                                         |
|--------------------------|-------------------------------------------------|
| Install                  | `pnpm install`                                  |
| Start local Postgres     | `docker compose up -d`                          |
| Dev (all apps)           | `pnpm dev`                                      |
| Lint + format check      | `pnpm lint` (fix: `pnpm lint:fix`)              |
| Typecheck                | `pnpm typecheck`                                |
| All tests                | `pnpm test`                                     |
| One package's tests      | `pnpm --filter <package> test`                  |
| One test file            | `pnpm --filter <package> test <path/to/file>`   |
| Build                    | `pnpm build`                                    |
| New DB migration         | `pnpm db:generate` then `pnpm db:migrate`       |

Use pnpm, never npm or yarn. Add dependencies with `pnpm --filter <package> add <dep>`.

## Repo map

```
apps/web          Next.js: UI + thin API layer (route handlers, server actions)
apps/worker       Background jobs: AI generation, publishing, scheduling
packages/config   Shared tsconfig + typed env loader
packages/db       Drizzle schema, migrations, DB client
packages/core     Business logic: workspaces, brands, assets, posts, permissions
packages/ai       Provider adapters (text via Vercel AI SDK, images per provider)
packages/agents   Agent definitions: prompt, input/output schema, required capability
packages/integrations  Meta, Shopify — all behind one publish interface
```

Each app and package has its own `AGENTS.md` for local rules. The file closest to the code you're
editing wins when rules conflict.

## Architecture rules

- Dependency direction: `apps/*` → `packages/core` → `packages/{db,ai,agents,integrations}` →
  `packages/config`. No imports in the other direction, no cycles, no app importing another app.
- `apps/web` never queries the database and never holds business logic. Route handlers and server actions
  only: validate input, check the session, call one `packages/core` function, return the result.
- Anything slow or that can fail and retry (AI calls, publishing, scheduled posts) runs as a job in
  `apps/worker`. The web app enqueues and polls; it never waits on a provider.
- Validate all external input with Zod at the boundary: request bodies, job payloads, webhook bodies,
  OAuth callbacks, and provider API responses.
- Read env vars only through the env loader in `packages/config`. Never use `process.env` elsewhere.
- Adding a new AI provider means adding an adapter in `packages/ai` that declares its capabilities. No
  provider-specific code outside `packages/ai`.

## Security rules (no exceptions)

- Every query on tenant data is scoped by `workspace_id`. A function that reads or writes tenant data
  takes `workspaceId` explicitly — never infer it.
- Customer API keys and OAuth tokens are stored encrypted and decrypted only in `apps/worker`, at call
  time. Never log them, return them to the client, put them in job payloads (pass a credential ID),
  include them in error messages, or write them in tests or fixtures.
- Check the user's role in `packages/core` for every write, not only in the UI.
- Verify signatures on every incoming webhook (Stripe, Shopify, Meta) before parsing it.
- Nothing is published to an external platform without an approved post.
- Never read or edit `.env` files other than `.env.example`.

## Workflow

1. **Start of session:** read `TODO.md`. Check that the current git branch matches the branch named
   there. If it doesn't, stop and ask.
2. **One task at a time,** in the order listed in `TODO.md`. Don't start work from a later feature.
3. **Before calling a task done:** `pnpm lint`, `pnpm typecheck` and `pnpm test` pass. Then tick the task
   in `TODO.md` and add a line to its log.
4. **Commit** each finished task on the feature branch using Conventional Commits
   (`feat(core): add workspace invites`, `fix(worker): retry publish on 429`).
   Never commit to `main`. Don't push, merge or rebase unless asked.
5. **Stop and ask** when:
   - the task needs a decision that isn't in `docs/architecture.md` or `TODO.md`
   - you'd add a dependency that isn't already named in `docs/architecture.md`
   - you'd change auth, encryption, permissions, or billing code beyond what the task says
   - a task turns out much bigger than described — propose a split instead

## Testing

- Vitest for unit and integration tests, next to the code: `foo.ts` → `foo.test.ts`.
- New logic in `packages/*` comes with tests. A bug fix comes with a test that fails without the fix.
- Tests never call real AI providers or social platforms. Mock at the adapter interface.
- Tests that need a database use the local Docker Postgres, not mocks of Drizzle.

## Keeping these docs true

- If you change the architecture or make a decision that isn't written down, update
  `docs/architecture.md` in the same commit.
- If the developer corrects the same thing twice, propose a line for the closest `AGENTS.md`.
- If an instruction here is wrong or outdated, say so instead of silently ignoring it.
