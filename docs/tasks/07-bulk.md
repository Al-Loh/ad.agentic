# Phase 7 · Edit product images in batches

[Progress](../../PROGRESS.md) · [Docs map](../index.md) · [Roadmap](../../ROADMAP.md) · [Setup](../ops/setup.md) · [Ticket rules](../../ROADMAP.md#how-to-use-the-tickets)

**Reads** [Bulk image editing](../specs/catalog.md#bulk-image-editing) · [Payments & usage](../specs/engineering.md#payments-and-usage)

Use [bulk editing](../specs/catalog.md#bulk-image-editing). Reuse the same pricing, foreground protection and approval rules as single edits. Start with primary images.

### 7.01 Freeze a selection

**Needs** [5.03](05-woocommerce.md#503-display-the-catalog-and-audit), [2.05](02-studio.md#205-implement-image-routing)  
**Work area** Product grid and batch domain

Select cards, a page or all matching products. Freeze IDs, source revision and primary slots. Exclude incomplete sync, missing images, ambiguous assignments and unresolved drafts. Enforce 15/50/100 limits on Growth/Team/Pro.

- [ ] **Verify** · New matches stay out. Trial and Starter cannot bypass restrictions. A multi-store selection shows accurate per-store counts.

### 7.02 Quote and sample

**Needs** [7.01](07-bulk.md#701-freeze-a-selection)  
**Work area** Style reference, form and wallet

Validate free text or an optional style reference for each target. Select representative samples. Show sample and total price and reuse accepted results.

- [ ] **Verify** · At the provisional rate 24 Team images total 192 credits including one sample. Continuing reserves 184. Changed inputs require a new quote.

### 7.03 Run bounded batches

**Needs** [7.02](07-bulk.md#702-quote-and-sample), [1.15](01-foundation.md#115-reserve-and-settle-credits)  
**Work area** Worker, child jobs and progress UI

Give each item its own state, hold and retry entitlement. Implement pause, resume, cancellation of pending work, fair concurrency and per-workspace budgets.

- [ ] **Verify** · One blocked item cannot spoil the batch. A restart or cancellation preserves confirmed results, reconciles in-flight calls and releases remaining holds.

### 7.04 Review and apply selected results

**Needs** [7.03](07-bulk.md#703-run-bounded-batches), [5.05](05-woocommerce.md#505-write-and-restore-product-revisions)  
**Work area** Contact sheet, approvals and receipts

Zoom and compare, exclude items, prevent flagged output use and group confirmations by shop. Save usable local assets independently. Validate the Shopify path only when its connector is ready.

- [ ] **Verify** · Simulate 20 successes, three conflicts and one failure. Retrying one write causes no new generation. No batch changes product visibility.

### 7.05 Check the second store path

**Needs** [7.04](07-bulk.md#704-review-and-apply-selected-results), [6.05](06-shopify.md#605-publish-to-a-selected-channel)  
**Work area** Mixed-store integration tests

Run the same workflow across both mock connectors. Revoke access to one shop between review and dispatch and verify receipts and restoration.

- [ ] **Verify** · Other authorized results remain available. No cross-store approval, credential or variant is reused.

## Exit check

The first connector can ship independently after 7.04. Enable mixed-store batches only after 7.05.

[Next phase → Inbox](08-inbox.md)
