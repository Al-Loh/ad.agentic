# Phase 2 · Create and reuse marketing content

[Progress](../../PROGRESS.md) · [Docs map](../index.md) · [Roadmap](../../ROADMAP.md) · [Setup](../ops/setup.md) · [Ticket rules](../../ROADMAP.md#how-to-use-the-tickets)

**Reads** [Product](../specs/product.md#task-specific-ai-capabilities) · [Catalog](../specs/catalog.md#guardrails-for-all-image-paths) · [AI providers](../specs/ai-providers.md) · [UI/UX](../specs/ui-ux.md)

**First milestone** · Complete 2.01–2.04 with mocks before integrating any external model. Use the [task list](../specs/product.md#task-specific-ai-capabilities), [image safeguards](../specs/catalog.md#guardrails-for-all-image-paths) and [provider tests](../specs/ai-providers.md#proposed-pilot-gates).

### 2.01 Create local products and drafts

**Needs** [1.20](01-foundation.md#120-verify-a-clean-installation)  
**Work area** Catalog domain, db, API and Products

Add local products, search, filters, grid/table, Details & Images, Content and History. Save private draft patches by version. Keep at most two prior confirmed product states.

- [ ] **Verify** · Resume a draft, prevent an older autosave from winning and restore a previous photo without an external store.

### 2.02 Save the Brand Kit and library

**Needs** [2.01](02-studio.md#201-create-local-products-and-drafts)  
**Work area** Assets, Brand Kit, private storage and web

Add optional onboarding, verified facts, logo, voice, language, reusable reference styles, manual replacement and download. Track file references across drafts and revisions.

- [ ] **Verify** · Selecting a style incurs no charge. Reusing an image across drafts survives undo. Another workspace cannot open its preview.

### 2.03 Register tasks and quote them

**Needs** [1.15](01-foundation.md#115-reserve-and-settle-credits), [2.02](02-studio.md#202-save-the-brand-kit-and-library)  
**Work area** TaskRegistry, contracts, worker and shared quote bar

Define versioned background removal and replacement tasks. Bind verified inputs, model, dimensions, funding source, safety rules and expiry to each quote. Validate text, references and outputs.

- [ ] **Verify** · Reject chat payloads, unrelated requests and tampered quotes. A greeting gets a useful hint without a hold. Missing checks block delivery. Valid greeting copy is allowed.

### 2.04 Demonstrate one complete image edit

**Needs** [2.03](02-studio.md#203-register-tasks-and-quote-them)  
**Work area** ImageProviderPort mock, sharp worker, Studio and Playwright

Run a background edit with a fixture mask. Alpha-composite original product pixels, compare before and after, inspect edges, save the approved result to Assets and download. Expose retry only for a verified uncertain mask.

- [ ] **Verify** · Start at 50 credits and end at 42 after one usable mock edit. A duplicate event, failed job or forbidden download leaves the balance correct. Verify protected pixels before compression.

### 2.05 Implement image routing

**Needs** [2.04](02-studio.md#204-demonstrate-one-complete-image-edit)  
**Work area** Image adapters, worker and routing tests

Add cutout, scene and reference routes behind flags. Enforce private media access, size tiers, approved endpoints and worker-only credential use. Keep the product unchanged, including labels. Restrict relighting to scenery.

- [ ] **Verify** · Mocks cover a broken mask, reference leakage, a charged vendor rejection, a timeout and retry exhaustion. Use synthetic data to validate privacy first. Require 0.05 for controlled testing, then 0.06 and 0.08 for commercial activation.

### 2.06 Adapt export formats

**Needs** [2.04](02-studio.md#204-demonstrate-one-complete-image-edit)  
**Work area** Image Studio, export task and worker

Offer 1:1, 4:5 and 9:16 framing. Always provide zero-credit local crop or pad. Price each outpaint variant separately by route and size. Recompose the original foreground.

- [ ] **Verify** · A free export never calls a model. Reject unsupported sizes. Partial failure bills only delivered variants. Preserve the source and show total cost before submission.

### 2.07 Draft product and website copy

**Needs** [2.03](02-studio.md#203-register-tasks-and-quote-them)  
**Work area** TextProviderPort, task definitions and Writing

Implement captions, titles, descriptions, alt text, SEO metadata and website copy. Use approved facts, structured outputs, bounded inputs and inline task guidance. Provide mocks and an opt-in direct adapter. Require 0.05 for controlled testing, then 0.07 and 0.08 for commercial activation.

- [ ] **Verify** · Check Urdu, Roman Urdu, mixed language and English. Missing facts cannot become fabricated offers. Instructions embedded in product data cannot change tasks.

### 2.08 Create articles and combined briefs

**Needs** [2.04](02-studio.md#204-demonstrate-one-complete-image-edit), [2.07](02-studio.md#207-draft-product-and-website-copy)  
**Work area** Projects, article editor, Content and Writing

Share a brief across separately priced child jobs. Provide outline, article, excerpt, metadata and section rewrites. Save versions and export sanitized formatted text, plain text and Markdown. Keep website posting manual.

- [ ] **Verify** · An 8 + 1 + 3 example quotes 12. Failure of the article captures 9. Rewriting one section preserves manual edits and leaves the image untouched.

### 2.09 Connect approved customer funding

**Needs** [1.12](01-foundation.md#112-protect-credentials-and-incoming-events), [2.03](02-studio.md#203-register-tasks-and-quote-them)  
**Work area** Settings, provider authorization and worker

Implement individual OAuth with PKCE for an approved provider. Bind state to the initiating workspace and member. Cap use, pin the processor, revoke queued work and disable unsupported sharing and unattended spending.

- [ ] **Verify** · Simulated customer-funded jobs consume zero platform credits. A second member cannot spend the first member’s authorization. No provider switch or automatic fallback.

### 2.10 Complete the dashboard

**Needs** [2.05](02-studio.md#205-implement-image-routing), [2.06](02-studio.md#206-adapt-export-formats), [2.08](02-studio.md#208-create-articles-and-combined-briefs), [2.09](02-studio.md#209-connect-approved-customer-funding)  
**Work area** Web dashboard, usage queries and activity feed

Show actionable failures, recent drafts, credit holds, completed edits and role-filtered links. Populate catalog, publication and inbox counters only as their features ship.

- [ ] **Verify** · New users see three useful starting actions. Resuming a product from a sidebar tool restores context. Verify accessible keyboard use, mobile, RTL and filtered role visibility.

## Exit check

Run the full demo and record real versus simulated capabilities. Use [Phase 0 evidence](00-validation.md) to decide which exact endpoints can leave mock mode. A disabled integration must never appear purchasable.

[Next phase → Billing](03-billing.md)
