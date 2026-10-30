# TODO

The one feature being worked on right now. Agents read this at the start of every session and update it
as they go. When the feature is merged into `main`, replace this file with the next feature from
`ROADMAP.md` (the old version stays in git history).

---

**Feature:** 0 — Foundation
**Branch:** `chore/foundation`
**Status:** not started

## Goal

A working, empty monorepo that every later feature builds on: apps and packages in place, local
Postgres, strict TypeScript, linting, tests, CI, and agent guardrails.

## Out of scope

Auth, database tables, UI beyond one status page, any AI or provider code.

## Tasks

- [ ] **0.1 Repo basics** — `.gitignore` (Node, Next.js, env files, `CLAUDE.local.md`), `README.md` with
      setup steps, `.nvmrc` pinned to Node LTS, `packageManager` field pinned to pnpm.
- [ ] **0.2 Workspace** — pnpm workspace + Turborepo; root scripts for every command in `AGENTS.md`.
- [ ] **0.3 Shared config** — `packages/config`: base tsconfig (strict) and a Zod env loader that fails at
      startup when a variable is missing. `.env.example` at the root.
- [ ] **0.4 Lint/format** — Biome at the root; `pnpm lint` and `pnpm lint:fix`.
- [ ] **0.5 Database** — `docker-compose.yml` with Postgres; `packages/db` with Drizzle client,
      migration scripts, no tables yet.
- [ ] **0.6 Web app** — `apps/web`: Next.js (App Router) + Tailwind + shadcn/ui; one page showing
      "DB connected ✓" via `packages/core` (respecting the "web never touches the DB" rule).
- [ ] **0.7 Worker app** — `apps/worker`: Node/TS process that starts, loads env, logs "worker ready" and
      shuts down cleanly on SIGTERM.
- [ ] **0.8 Empty packages** — `packages/core`, `ai`, `agents`, `integrations` with an `index.ts` each.
- [ ] **0.9 Tests** — Vitest wired through Turborepo; one sample test per package so `pnpm test` runs.
- [ ] **0.10 CI** — GitHub Actions: install, lint, typecheck, test, build on every push and PR.
- [ ] **0.11 Agent files per package** — an `AGENTS.md` (local purpose, rules, commands) and a
      `CLAUDE.md` containing `@AGENTS.md` in each app and package.
- [ ] **0.12 Agent guardrails** — `.claude/settings.json`: deny reading/editing `.env` files (except
      `.env.example`); a `Stop` hook that runs lint + typecheck so an agent can't finish with them failing.

## Done when

Fresh clone → `pnpm install` → `docker compose up -d` → `pnpm dev` shows "DB connected ✓", and
`pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` all pass locally and in CI.

## Log

<!-- Newest first. One line per finished task or session: date — what was done — what's next / blockers. -->
