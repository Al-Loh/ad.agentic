# Documentation map

How all documentation in **ad.agentic** connects. Read only the files relevant to your active ticket.

```text
Root entrypoints (always start here)
├── AGENTS.md          ← Standing rules, architecture boundaries & verification gates
├── CLAUDE.md          ← 1-line pointer to AGENTS.md for Claude Code
├── PROGRESS.md        ← Living session state: active branch, done & exact NEXT ticket
└── ROADMAP.md         ← Master phase index, build order, test matrix & launch gates

docs/
├── index.md           ← This map
├── specs/             ← Stable design & architecture specs (read on demand)
├── tasks/             ← The 79 executable TODO tickets grouped by phase (00–09)
├── ops/               ← Local setup, external service accounts & staging/release runbooks
└── archive/           ← Historical planning context (skip unless specifically needed)
```

---

## Quick routing: what to read for your task

| If you are working on… | Read these files |
| --- | --- |
| Starting any coding session | [AGENTS.md](../AGENTS.md) → [PROGRESS.md](../PROGRESS.md) → active ticket in `docs/tasks/` |
| Local setup, tooling, Docker, or verification commands | [docs/ops/setup.md](ops/setup.md) |
| Architecture, DB schema, RLS, RBAC, credits, approvals, security | [docs/specs/engineering.md](specs/engineering.md) |
| Features, AI task table, pricing/plans, navigation, billing constraints | [docs/specs/product.md](specs/product.md) |
| Product catalog, health audit, conflicts, visibility, bulk edits, blog export | [docs/specs/catalog.md](specs/catalog.md) |
| Visual identity, tokens, Light/Dark modes, layout shell, RTL (`dir="auto"`) | [docs/specs/ui-ux.md](specs/ui-ux.md) |
| Image/text AI providers, fal.ai hybrid pipeline, credit math, BYOK | [docs/specs/ai-providers.md](specs/ai-providers.md) |
| VPS Docker Compose, Caddy, Better Auth deployment, backups & budgets | [docs/specs/deployment.md](specs/deployment.md) |
| External test accounts, approvals, staging rehearsal & launch cutover | [docs/ops/services.md](ops/services.md), [docs/ops/release.md](ops/release.md) |

---

## Specs (`docs/specs/`)

Stable source-of-truth specifications. Only modify these when requirements change intentionally.

- [product.md](specs/product.md) — Product scope, task-specific AI capabilities, pricing/credits, navigation and commercial constraints.
- [catalog.md](specs/catalog.md) — Product grid/editor wireframes, Catalog Health Audit, conflict resolution, visibility, bulk edits and blog export.
- [ui-ux.md](specs/ui-ux.md) — Brand identity, color/theme system, typography/RTL, layout architecture and screen patterns.
- [engineering.md](specs/engineering.md) — System architecture, monorepo boundaries, RBAC matrix, data model invariants and security/resilience workflows.
- [ai-providers.md](specs/ai-providers.md) — Provider benchmarks, pay-as-you-go fal.ai hybrid image pipeline, credit math and BYOK rules.
- [deployment.md](specs/deployment.md) — VPS Docker Compose topology, Caddy routing, Better Auth hosting, backups and monthly budgets.

## Executable tasks (`docs/tasks/`)

Each phase file starts with shared **Reads** links. Each ticket has its own **Needs**, **Work area** and **Verify** checkbox. See [ROADMAP.md](../ROADMAP.md) for build order and release gates and [AGENTS.md](../AGENTS.md#ticket-completion-order) for the completion steps.

- [00-validation.md](tasks/00-validation.md) — Phase 0: Validate merchants, payments, channels, privacy and AI benchmarks (founder/parallel).
- [01-foundation.md](tasks/01-foundation.md) — Phase 1: Workspace scaffold, local services, RLS migrations, auth, uploads, credits and approvals.
- [02-studio.md](tasks/02-studio.md) — Phase 2: Local products, Image Studio, writing, articles, combined briefs and dashboard.
- [03-billing.md](tasks/03-billing.md) — Phase 3: Plans, hosted checkout, verified webhooks, subscriptions, credit packs and reconciliation.
- [04-social.md](tasks/04-social.md) — Phase 4: Facebook/Instagram connections, composer, publishing, carousels and campaign packs.
- [05-woocommerce.md](tasks/05-woocommerce.md) — Phase 5: WooCommerce diagnostics, resumable sync, catalog audit, revisions and visibility.
- [06-shopify.md](tasks/06-shopify.md) — Phase 6: Shopify install, billing, sync, approved edits and channel visibility.
- [07-bulk.md](tasks/07-bulk.md) — Phase 7: Frozen selections, quotes/samples, bounded bulk batches and selective apply.
- [08-inbox.md](tasks/08-inbox.md) — Phase 8: Comment ingestion, Hot Buyer triage, grounded drafts and guarded auto-replies.
- [09-agency.md](tasks/09-agency.md) — Phase 9: Multi-client billing accounts, context switching and Magic Approval Links.

## Operations (`docs/ops/`)

- [setup.md](ops/setup.md) — Laptop prerequisites, one-time workspace creation, local stack commands and verification checks.
- [services.md](ops/services.md) — External service accounts, review requirements and evidence register.
- [release.md](ops/release.md) — Hosting decision, staging rehearsal, production cutover and rollback checklist.

## Archive (`docs/archive/`)

Historical context preserved for reference; agents do not need to read these during normal ticket work.

- [original-prompt.md](archive/original-prompt.md) — Original product brief.
- [planning-review.md](archive/planning-review.md) — Pre-implementation provider validation, risk findings and cost scenarios.
