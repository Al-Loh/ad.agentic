# Phase 5 · Connect WooCommerce

[Progress](../../PROGRESS.md) · [Docs map](../index.md) · [Roadmap](../../ROADMAP.md) · [Setup](../ops/setup.md) · [Ticket rules](../../ROADMAP.md#how-to-use-the-tickets)

**Reads** [Catalog](../specs/catalog.md) · [Social & catalog adapters](../specs/engineering.md#social-and-catalog-adapters) · [Services](../ops/services.md#commerce)

Use a [private test shop](../ops/services.md#commerce) and the [catalog workflows](../specs/catalog.md). Start with read access. This work can proceed during Meta review.

### 5.01 Verify a store connection

**Needs** [3.04](03-billing.md#304-manage-the-subscription-lifecycle), [1.12](01-foundation.md#112-protect-credentials-and-incoming-events)  
**Work area** CommerceStorePort, worker and Settings

Validate the HTTPS origin, public network destination, redirects and credentials. Check TLS, response type, API access and known media permissions. Suggest fixes for blocked REST access. Use an unknown state for unproven writes.

- [ ] **Verify** · Refuse non-public destinations and cross-origin credential forwarding. Timeouts and ambiguous responses produce actionable diagnostics without a test write.

### 5.02 Import and resync the catalog

**Needs** [5.01](05-woocommerce.md#501-verify-a-store-connection)  
**Work area** Catalog worker, products, variants, categories and sync cursors

Import pages with progress, per-shop IDs, hierarchy, variants and gallery order. Resume interrupted pages. Verify webhook events, reconcile periodically and tombstone confirmed deletions.

- [ ] **Verify** · Two full imports yield no duplicates. A partial page cannot erase products. Identical SKUs across two shops remain distinct.

### 5.03 Display the catalog and audit

**Needs** [5.02](05-woocommerce.md#502-import-and-resync-the-catalog)  
**Work area** Products, dashboard and deterministic audit worker

Support source, collection, category, status and text filters, local groups and partial sync flags. Define configurable copy and image checks, including background heuristics. Recompute affected flags after changes.

- [ ] **Verify** · Zero AI calls and zero credits. One product in two categories counts once. Uncertain flags are labeled. Audit filters link to individual actions and only enabled batch tools.

### 5.04 Review store edits

**Needs** [5.02](05-woocommerce.md#502-import-and-resync-the-catalog), [1.16](01-foundation.md#116-add-reusable-approvals)  
**Work area** Product editor, per-member drafts and patch approvals

Compare baseline, draft and current source before approval. Preserve unrelated fields. Allow deliberate last-write-wins on confirmed fields. Prevent price, stock, SKU, URL and category writes.

- [ ] **Verify** · A newer price survives a title edit. Overlapping changes prompt a decision. Removed media or ambiguous variants stop review.

### 5.05 Write and restore product revisions

**Needs** [5.04](05-woocommerce.md#504-review-store-edits), [1.13](01-foundation.md#113-quarantine-and-promote-uploads)  
**Work area** Commerce worker, immutable assets and checkpoints

Apply the approved patch only. Secure the previous media first, upload new bytes, preserve order and variant bindings, then verify each field. Offer restoration as another approved change.

- [ ] **Verify** · Three confirmed updates keep at most two checkpoints. A partial write is reconciled without repeating successes. Restoring leaves social posts and independent assets untouched.

### 5.06 Control visibility separately

**Needs** [5.05](05-woocommerce.md#505-write-and-restore-product-revisions)  
**Work area** Owner/admin controls, approvals and store worker

Implement supported draft and publish transitions with explicit affected-store confirmation. Keep pending, private and unknown states under native control.

- [ ] **Verify** · Saving content or restoring a photo never changes status. A visibility change after approval stops dispatch.

### 5.07 Validate the first shop workflow

**Needs** [5.03](05-woocommerce.md#503-display-the-catalog-and-audit), [5.06](05-woocommerce.md#506-control-visibility-separately)  
**Work area** Browser tests and connector runbook

Test blog generation with product context, manual export, update notifications, connection revocation, uninstall and deletion. Add operator guidance for orphaned uploads.

- [ ] **Verify** · A read-only store supports import and export. Revocation stops writes. Successful changes clear matching flags, and another tenant cannot access product data.

## Exit check

Run a separate authorized sandbox check on a disposable store. Include a variable product, a previous gallery and interrupted upload. Document which permissions and hosting conditions are supported.

[Next phase → Shopify](06-shopify.md)
