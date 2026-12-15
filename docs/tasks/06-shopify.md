# Phase 6 · Connect Shopify

[Progress](../../PROGRESS.md) · [Docs map](../index.md) · [Roadmap](../../ROADMAP.md) · [Setup](../ops/setup.md) · [Ticket rules](../../ROADMAP.md#how-to-use-the-tickets)

**Reads** [Catalog conflicts & visibility](../specs/catalog.md#drafts-conflicts-and-visibility) · [Social & catalog adapters](../specs/engineering.md#social-and-catalog-adapters) · [Services](../ops/services.md#commerce)

Reuse the commerce domain and [store safety controls](../specs/catalog.md#drafts-conflicts-and-visibility). Resolve commercial distribution before promising this connector.

### 6.01 Confirm distribution and billing

**Needs** [0.04](00-validation.md#004-check-social-and-commerce-access), [3.06](03-billing.md#306-reconcile-money-and-rehearse-recovery)  
**Work area** Founder and developer · billing bridge

Document the permitted distribution channel and who bills new and existing customers. Map install, approval, billing event, cancellation and uninstall states.

- [ ] **Verify** · A workspace cannot pay twice for one period. Unsupported billing paths remain disabled.

### 6.02 Install and revoke an authorized shop

**Needs** [6.01](06-shopify.md#601-confirm-distribution-and-billing), [5.01](05-woocommerce.md#501-verify-a-store-connection)  
**Work area** Shopify adapter, callbacks, worker and Settings

Implement minimal scopes, verified installation identity, revocation, authenticated webhooks and required privacy event handling.

- [ ] **Verify** · Reject wrong shop or state, replayed callbacks and revoked credentials. An uninstall stops pending work and removes access.

### 6.03 Sync Shopify products

**Needs** [6.02](06-shopify.md#602-install-and-revoke-an-authorized-shop), [5.03](05-woocommerce.md#503-display-the-catalog-and-audit)  
**Work area** GraphQL adapter, import and audit

Pin the tested API version, resume pagination, respect throttling and map variants, categories, collections and media independently. Reuse deterministic audits.

- [ ] **Verify** · Duplicate updates converge, overlapping collections produce correct counts and removed variants invalidate affected pending edits.

### 6.04 Apply approved changes

**Needs** [6.03](06-shopify.md#603-sync-shopify-products), [5.05](05-woocommerce.md#505-write-and-restore-product-revisions)  
**Work area** Commerce worker and history

Check mutations for field-level errors, wait for media readiness and re-read actual associations. Keep draft and conflict behavior consistent with WooCommerce.

- [ ] **Verify** · Test asynchronous failure, changed gallery, shared media and fresh restoration. No accidental overwrites of price or variant associations.

### 6.05 Publish to a selected channel

**Needs** [6.04](06-shopify.md#604-apply-approved-changes), [5.06](05-woocommerce.md#506-control-visibility-separately)  
**Work area** Shopify channel permissions and visibility UI

Distinguish global product activation from publication to a channel. Preview all affected channels and offer native links for uncertain operations.

- [ ] **Verify** · A single-channel removal leaves other channels alone. An intervening publication change stops dispatch. Reconcile a partial activation before retrying.

## Exit check

Verify install, charges, import, write-back, restoration and removal on a [development store](../ops/services.md#commerce). Complete applicable reviews and prove privacy callbacks before broad release.

[Next phase → Bulk](07-bulk.md)
