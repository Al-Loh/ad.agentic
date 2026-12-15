# Delivery and launch plan

[Progress](PROGRESS.md) · [Docs map](docs/index.md) · [Product](docs/specs/product.md) · [Catalog](docs/specs/catalog.md) · [Engineering](docs/specs/engineering.md) · [Original brief](docs/archive/original-prompt.md)

**Ready for detailed implementation.** Start with [local setup](docs/ops/setup.md). The founder can begin [merchant and account checks](docs/tasks/00-validation.md) while the first coding agent works on [1.01 · Scaffold the workspace](docs/tasks/01-foundation.md#101-scaffold-the-workspace). All tickets are open.

## Build order

| Phase and tickets | Count | Prior estimate | Evidence at the end |
| --- | ---: | ---: | --- |
| [0 · Validate dependencies](docs/tasks/00-validation.md) | 8 | 1–2 weeks | Record pilot evidence, eligible providers, payment options and caps |
| [1 · Secure foundation](docs/tasks/01-foundation.md) | 20 | 2–3 weeks | Clean install, tenant isolation, private uploads and single-charge recovery |
| [2 · AI Studio](docs/tasks/02-studio.md) | 10 | 4–7 weeks | A merchant turns one photo into reusable content |
| [3 · Subscriptions and billing](docs/tasks/03-billing.md) | 6 | 2–3 weeks | Verified payment, credit grant, reversal and expiry |
| [4 · Social publishing](docs/tasks/04-social.md) | 8 | 3–5 weeks | Approved posts, safe partial recovery and pilot feedback |
| [5 · WooCommerce](docs/tasks/05-woocommerce.md) | 7 | 5–7 weeks | Resumable sync, audit, approved edits and restoration |
| [6 · Shopify](docs/tasks/06-shopify.md) | 5 | 4–6 weeks | Compliant install, billing, channel visibility and uninstall |
| [7 · Bulk editing](docs/tasks/07-bulk.md) | 5 | 3–5 weeks | Sample, quote, cancellation and per-item receipts |
| [8 · Comment inbox](docs/tasks/08-inbox.md) | 5 | 3–5 weeks | Grounded drafts, controlled replies and human handoff |
| [9 · Agency mode](docs/tasks/09-agency.md) | 5 | 2–3 weeks | Isolated client billing and scoped external review |

**First demo** · After [2.04](docs/tasks/02-studio.md#204-demonstrate-one-complete-image-edit), a verified owner starts with 50 trial credits, creates a local product and downloads a simulated eight-credit edit. The wallet shows 42, including after a duplicate delivery. A second workspace cannot read the file.

The 79 tickets are ordered for one developer. The numbered phase files hold current ticket IDs and replace the preliminary ticket grouping in the [review](docs/archive/planning-review.md). Dependencies show what can move independently. The prior ranges sum to 12–20 developer-weeks through the social pilot and 29–46 through Agency. They predate the expanded scope. Re-estimate after the first demo. Platform approvals and merchant renewals run on their own calendars.

## How to use the tickets

1. Read the [handbook](AGENTS.md) and [progress table](PROGRESS.md). Open the phase file and check the selected ticket's **Needs**. Use the phase's **Reads** links and the ticket's own references to find relevant sections. Keep the change within the ticket's **Work area** plus supporting tests and documentation.
2. Build one demonstrable result at a time. The founder owns commercial decisions and external account approvals. The coding agent owns implementation and test evidence unless another owner is named. Use local fixtures and mock adapters until an integration is authorized.
3. For each tenant workflow, test success, isolation or role denial, and a relevant failure such as duplicate delivery or stale revision. Enforce the [engineering rules](docs/specs/engineering.md#core-code-patterns-and-modularity), including server-side authorization and worker-only external operations subject to the handbook exceptions. Review migrations and verify OpenAPI changes where relevant.
4. Follow the [ticket completion order](AGENTS.md#ticket-completion-order). Run the [applicable checks](docs/ops/setup.md#5-verify-a-working-local-installation) and the ticket's **Verify** case. Record evidence below its checkbox. On success, mark it complete, update [PROGRESS.md](PROGRESS.md), review the staged changes and commit the ticket and handoff together. Leave blocked tickets open and document what remains.
5. Run the phase exit check before activating that capability for customers. A mock pass proves local behavior. Track production eligibility separately in the [service register](docs/ops/services.md#evidence-to-carry-into-the-roadmap). Require explicit authorization for purchases, production deployment or live external actions.

### Scope and release order

- **Local build** — Phase 0 runs alongside Phase 1. No outside account is required for local scaffolding or the first demo.
- **First paid pilot** — Check [AI, payment and privacy findings](docs/archive/planning-review.md) and complete the [staging rehearsal](docs/ops/release.md). Sell only available features. If Meta approval is delayed, test paid exports and start WooCommerce while waiting.
- **Expansion** — Launch stores independently. Bulk editing can begin with one verified store. Keep automatic replies and multi-client access disabled until their separate release checks pass.
- **Outside this build** — Paid advertising, remote blog publishing and the deferred items at the end of this file. Blog export is included.

## First week

1. Founder recruits merchants and collects consented examples, existing workflow timings, typical monthly volumes, preferred payment methods and primary store platform.
2. Founder checks merchant eligibility for the actual business entity, an international merchant of record and Safepay. Verify settlement, recurring eligibility, international cards, taxes, signed webhook delivery and refunds. Document an alternative prepaid offer if recurring approval takes longer.
3. Developer builds a channel capability matrix with account type, operation, permission, API version, test response, review status and fallback. Test both Page and Instagram workflows. Prepare consent screens, privacy and deletion URLs, reviewer credentials and demonstration recordings as required.
4. Developer tests background fidelity and failure cost on difficult images. Compare provider reliability, commercial output terms, supported BYOK use, data retention and processing region. Benchmark writing quality on the same briefs. Validate the [pilot defaults](docs/specs/ai-providers.md) against actual costs and quality. Confirm commercial permissions and Pakistan billing before live use. Keep customer-funded access gated until authorized.
5. Review mockups with merchants. Decide the first connector from demand and distribution feasibility. Record plan assumptions, acceptance thresholds and a stop or proceed decision.

## Test and release controls

Use unit tests for role matrices, state transitions, rate cards and reply policies. Run integration tests against real isolated PostgreSQL and object storage test instances. Mock provider boundaries in CI using sanitized fixtures. Use dedicated sandbox accounts for separate contract checks. Never exercise customer stores or post publicly in automated tests.

| Failure to simulate | Required result |
| --- | --- |
| Request pricing without JavaScript and open a missing public page | Pricing HTML includes its content and metadata. Unknown public routes return 404 |
| Refresh a product URL and request a missing API endpoint | Product editor loads and the API returns a structured 404 without UI HTML |
| Enter only a greeting in a blog brief, then request a greeting in a valid caption | First input shows guidance with no provider call or credit hold. Second proceeds with the normal quote |
| Submit a made-up task, chat payload or unauthorized reply request via API or BYOK | Reject before provider dispatch. Repeated attempts are rate-limited |
| Embed unrelated instructions in a saved style, product description or reference | No change of task, access to unrelated context or live action |
| Return conversational text inside a valid article response or fail a safety check | Withhold output and release the hold on definitive rejection. Never retry a rejection automatically |
| Replay a successful job or change the brief after quoting | No duplicate charge. A changed brief requires a fresh quote |
| Send a greeting-only comment to a Pro post | No inference, public response or AI charge |
| Edit a blog section while a generation is pending | Preserve manual edits and offer the generated version separately |
| Connect two stores concurrently on Growth | Only one connection becomes active |
| Swap workspace IDs, asset paths, job IDs or OAuth state | Denied without revealing another tenant's metadata |
| Remove admin after approval or downgrade before dispatch | Worker cancels unauthorized action |
| Trial expires or verification is replayed | No duplicate 50-credit grant, charge or automatic conversion |
| Replay a pack payment and cross a renewal boundary | Grant once, preserve purchased expiry and spend earliest expiry first |
| Two jobs compete for final credits, worker crashes after capture | No negative spendable balance or double debit |
| Forged payment callback, wrong currency, delayed refund or replay | No unverified entitlement, consistent reconciled ledger |
| Expired BYOK credential or revoked Meta token | Action pauses and owner can reconnect without unexpected charges |
| Provider accepts a post then times out | No blind retry or duplicate live post |
| Submit a multi-slide carousel with invalid slide count or fail mid-container upload | Reject invalid inputs before dispatch; mid-upload failure leaves no broken half-published carousel live |
| Claim a second free retry on a flagged mask or forge a flagged-mask status client-side | Server enforces at most one free retry per flagged parent job; further retries require a fresh paid quote |
| Run Catalog Health Audit across an imported store and fix a flagged item | Audit consumes zero AI credits, filters accurately and clears resolved flags incrementally |
| Edit a title externally while a draft changes title and image | Warn about title overlap, allow overwrite and preserve unrelated edits |
| External write after approval or partial upload failure | Verify latest state, surface mismatches, reconcile orphan media and avoid stale replay |
| Three product updates, undo and checkpoint expiry | At most two earlier states remain, restoration preserves gallery mapping and independent library assets |
| Abandon edit, then share generated image without a store | Reuse on Instagram and Facebook or hand off to WhatsApp without regeneration or store writes |
| Visibility impact changes between approval and execution | Stop, require fresh review and preserve unrelated sales channels |
| Malicious store URL, oversized image or injected comment | Block unsafe fetch or processing and suppress public reply |
| Deleted comment, repeated webhook or reply to own message | No duplicate response or feedback loop |
| Edit a post after sending a Magic Approval Link or replay an expired link | Link rejects approval on digest mismatch or expiry and exposes no unrelated workspace data |
| WooCommerce store behind WAF/Cloudflare blocking REST writes or stripping auth headers | Show verified failures and unknown write permissions separately without modifying the store |
| Restore database from backup | Verify tenant isolation and reconcile payments and live effects before resuming |

Before automatic replies, evaluate at least 200 labeled cases across intended languages, including ambiguous products and hostile inputs. Require zero critical false claims or private disclosures and at least 98% correct answers among cases selected for auto-send. Report coverage separately to expose excessive abstention. Manually inspect the first 100 suggested replies. Pause automation on any critical error. These are proposed release thresholds, not accuracy guarantees.

## Launch checklist

- [ ] Founder verifies actual provider agreements, local payment eligibility, international checkout coverage, measured model costs, pack and subscription margins at full use, trial budget, cancellation terms for packs, refund policy, privacy notice, tax handling and support contact.
- [ ] Engineering verifies production scopes, revocation, webhook authenticity, tenant isolation, key rotation, deletion, accessibility and mobile review screens.
- [ ] Independent reviewer tests authorization, file processing, outbound requests, BYOK isolation, billing and external write paths. Resolve critical and high findings before production.
- [ ] Operations rehearses restore, incident handling, stuck payment reconciliation and emergency pause of publishing, store writes and replies independently.
- [ ] Release behind workspace flags. Start with internal accounts, expand to five pilot merchants, then widen after the product and safety gates pass. Roll back code with compatible migrations. Treat already published content as a separate recovery action.
- [ ] Review support incidents, rejection reasons, provider spend, renewal outcomes and API changes weekly. Assign an owner to each unresolved risk.

## Decisions for the founder

Choose the VPS region and PostgreSQL placement after measuring latency, peak memory under image processing and restore time. See the [deployment guide](docs/specs/deployment.md).

1. Which five business owners can demonstrate their current tool switching and test one shared brief? Include at least one without a connected store.
2. Which store platform do those merchants actually use? Prioritize that connector if billing and distribution permit.
3. Is prepaid monthly access acceptable if recurring approval takes longer? This determines the initial checkout promise.
4. Which languages and product categories must public replies handle? Keep unsupported cases human-reviewed.
5. What monthly spend can the company risk on AI before receiving settlements? Set a hard platform budget and per-workspace trial cap before opening enrollment.

Defer video, scheduling, direct messages, order support, bulk unattended changes, custom roles, AI performance analytics and additional commerce platforms until the core workflow retains paying customers.
