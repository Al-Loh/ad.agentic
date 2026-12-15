# ad.agentic progress & session handoff

**Last updated:** 16 December 2026 · **Stage:** Planning complete, ready for Ticket 1.01

## Active session state

| Field | Value |
| --- | --- |
| **Active phase** | [Phase 1 · Build a secure local foundation](docs/tasks/01-foundation.md) |
| **Active branch** | `main` holds the planning baseline. Create `phase-1/foundation` from it before starting ticket 1.01 |
| **Last completed ticket** | None (0 / 79 tickets completed) |
| **Next coding ticket** | [1.01 · Scaffold the workspace](docs/tasks/01-foundation.md#101-scaffold-the-workspace) |
| **Parallel founder track** | [Phase 0 · Validate dependencies](docs/tasks/00-validation.md) (`0.01`, `0.03`, `0.05`) |
| **Current blockers / gotchas** | No blocker for 1.01. Keep private founder notes excluded and all product integrations mocked or local. |

**Starting a session** — Read [AGENTS.md](AGENTS.md), check this table and inspect the working tree. Open the [active phase file](docs/index.md#executable-tasks-docstasks), check the ticket's **Needs** and use the phase's **Reads** links and the ticket's own references to find relevant sections.

**Finishing a ticket** — Follow the [ticket completion order](AGENTS.md#ticket-completion-order). Verify the work, record evidence, mark the ticket complete and update this table before reviewing the staged diff and committing. Leave blocked tickets open and document the next step.

---

## Project overview

ad.agentic is an international marketing workspace for small businesses. It brings product photo editing, writing, catalog management and social publishing together through task-specific AI tools. There is no general chatbot.

The planning baseline is ready. Implementation has not started. The [documentation map](docs/index.md) lists the specs and runbooks. The [roadmap](ROADMAP.md) links to ten phase task files in `docs/tasks/`. [Local setup](docs/ops/setup.md) separates verified local tools from commands that will be added during Phase 1.

## Where we stand

| Planning area | Status | Decision or reference |
| --- | --- | --- |
| Product requirements | Agreed | [Product plan](docs/specs/product.md) and [catalog workflows](docs/specs/catalog.md) |
| Subscriptions and pricing | Provisional | [Four monthly plans](docs/specs/product.md#packaging-experiment) at $10 (250 cr), $25 (650 cr), $50 (1,400 cr) and $100 (3,000 cr), plus a seven-day trial with 50 credits and an Agency multi-client expansion tier. Revisit rates using measured costs. |
| Technology stack | Agreed | [Engineering](docs/specs/engineering.md). React + Vite + TanStack + Tailwind + shadcn/ui, Fastify + Zod/OpenAPI, Node.js worker (`sharp`), pnpm monorepo, Better Auth, PostgreSQL + Drizzle + `pg-boss`, Vitest + Playwright + Biome. |
| Infrastructure and hosting | Planned | [VPS deployment](docs/specs/deployment.md). Compare Hetzner, R2 and Resend with a managed database option using [the same cost categories](docs/ops/release.md#1-make-a-hosting-decision). The provider, region and monthly bill remain open. |
| Security architecture | Planned | [Engineering controls](docs/specs/engineering.md). Tenant isolation (RLS + `withTenantTx`), role checks, credential protection, AI guardrails and approval of live actions still need implementation and testing. |
| AI providers | Provisional | [Provider research](docs/specs/ai-providers.md). GPT-6 Luna for writing and pay-as-you-go fal.ai hybrid pipeline (Bria RMBG / BiRefNet + FLUX.1 Fill [pro] + local pixel-lock composite) for images, with Photoroom Plus and Vertex AI / Gemini as benchmarks. Working rates are 2 credits cutout, 4 AI aspect-ratio outpaint, 8 standard background replacement and 16–20 premium scenes (with 1 free retry on flagged masks). |
| UI/UX and branding | Agreed | [UI/UX specification](docs/specs/ui-ux.md). Editorial Studio × Precision Commerce (Light-first + optional Dark mode, Indigo accent, top header only when logged out, collapsible left sidebar + utility bar when logged in, RTL `dir="auto"` support). |
| Engineering standards and agent instructions | Agreed | [Agent handbook](AGENTS.md) and [Engineering](docs/specs/engineering.md). Strict monorepo boundaries, 6 clean code patterns (Ports & Adapters, `TaskRegistry`, thin routes, `withTenantTx`, state machines, typed errors) and mandatory verification gates. |
| Development backlog | Ready | 79 open tickets with prerequisites, module scope and acceptance checks. |

## Next actions

| Owner | First action | Evidence |
| --- | --- | --- |
| Founder | [0.01 · Recruit pilot merchants](docs/tasks/00-validation.md#001-recruit-five-pilot-merchants) and [0.03 · Check payments](docs/tasks/00-validation.md#003-qualify-checkout-and-settlement) | Anonymized pilot baseline and merchant eligibility status |
| Coding agent | [1.01 · Scaffold the workspace](docs/tasks/01-foundation.md#101-scaffold-the-workspace) | Clean install, strict typecheck and build |
| Integration developer | [0.05 · Provider privacy and rights](docs/tasks/00-validation.md#005-verify-provider-privacy-and-rights) | Verified routes or explicitly disabled services |

**Recommended first coding prompt**

> Read AGENTS.md, PROGRESS.md, docs/ops/setup.md and ticket 1.01 in docs/tasks/01-foundation.md. Implement only that ticket on `phase-1/foundation`. Follow the one-time pnpm commands in docs/ops/setup.md. Use the official Vite and Fastify TypeScript generators through pnpm create. Never handwrite the scaffold. Record the generator commands and versions. Verify the workspace list, clean install, import boundaries, typecheck and build. Follow the ticket completion order in AGENTS.md, including the evidence and PROGRESS.md updates in the same commit. Report files changed, verification results and any blockers. Keep product integrations offline.

**First product milestone** · [2.04 · Mock image edit](docs/tasks/02-studio.md#204-demonstrate-one-complete-image-edit). Keep the [review findings](docs/archive/planning-review.md) available when planning live integrations. The design checklist below records agreed specifications. The screens and prototypes still need to be built and tested.

## Completed design checklist

- [x] Brand identity and logo ([UI/UX spec](docs/specs/ui-ux.md#brand-identity-and-logo))
- [x] Color palette and typography ([UI/UX spec](docs/specs/ui-ux.md#color-system-and-theme-modes))
- [x] Light and dark modes (Light default + Dark toggle + neutral Image Studio canvas)
- [x] Sidebar, header (workspace switcher, notification bell) and navigation (Header-only logged out; collapsible sidebar logged in)
- [x] Dashboard layout (attention queue, Catalog Health Audit highlights, monthly activity)
- [x] Product catalog, health audit filters and product editor
- [x] AI generation interfaces (Image Studio + `1:1/4:5/9:16` frames, Writing, Multi-Slide Carousels, Campaign Launch Packs)
- [x] Comment Inbox (Hot Buyer triage, drafts and handoffs) and Agency Magic Approval Link review screen
- [x] Reusable component design system (Tailwind + shadcn/ui + Shared AI Quote Bar)
- [x] Mobile responsiveness and RTL (`dir="auto"`) text support for Urdu/multilingual copy
