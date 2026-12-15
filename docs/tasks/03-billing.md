# Phase 3 · Take payments and manage subscriptions

[Progress](../../PROGRESS.md) · [Docs map](../index.md) · [Roadmap](../../ROADMAP.md) · [Setup](../ops/setup.md) · [Ticket rules](../../ROADMAP.md#how-to-use-the-tickets)

**Reads** [Product pricing](../specs/product.md#packaging-experiment) · [Payments & usage](../specs/engineering.md#payments-and-usage) · [Services](../ops/services.md#payments)

Use the [plan table](../specs/product.md#packaging-experiment) and [ledger rules](../specs/engineering.md#payments-and-usage). Keep checkout disabled until [merchant eligibility](../ops/services.md#payments) and actual deliverables are verified.

### 3.01 Define the saleable catalog

**Needs** [1.15](01-foundation.md#115-reserve-and-settle-credits), [2.10](02-studio.md#210-complete-the-dashboard)  
**Work area** Billing policies, plan versions and pricing page

Separate plan definitions from available features. Configure currency, effective dates, renewal and upgrade or downgrade rules. Decide limits on expired subscriptions, pack validity and grace access. Publish only working capabilities.

- [ ] **Verify** · Trial, Starter, Growth, Team and Pro give the correct entitlements. A missing feature cannot be promised by a hidden checkout URL.

### 3.02 Open hosted checkout

**Needs** [3.01](03-billing.md#301-define-the-saleable-catalog)  
**Work area** BillingGatewayPort, adapters, API and checkout UI

Create idempotent pending invoices with server-calculated amount, currency and line items. Use hosted checkout and a pending return page. Distinguish prepaid periods from recurring access.

- [ ] **Verify** · Forged plan prices and repeated clicks cannot change amounts or duplicate invoices. The redirect alone grants nothing.

### 3.03 Verify payment events

**Needs** [3.02](03-billing.md#302-open-hosted-checkout)  
**Work area** Webhook inbox, billing worker and grants

Verify the raw signature, record once and reconcile against provider records asynchronously. Check merchant, invoice, amount, currency and final state before activating.

- [ ] **Verify** · Simulate duplicate, delayed and out-of-order events, wrong currency and gateway downtime. One paid line grants once.

### 3.04 Manage the subscription lifecycle

**Needs** [3.03](03-billing.md#303-verify-payment-events)  
**Work area** Subscriptions, workspace entitlements, Settings and notifications

Implement renewal, failed payment, cancellation, plan changes, receipts and export grace. Require selection of retained seats and destinations when limits shrink.

- [ ] **Verify** · No credits on failed renewal. Entitlements change on the agreed date. Test concurrent invites, queued paid operations and an upgrade across a period boundary.

### 3.05 Sell optional credit packs

**Needs** [3.04](03-billing.md#304-manage-the-subscription-lifecycle)  
**Work area** Pack checkout, expiry and balance UI

Apply the approved cancellation and expiry policy. Issue a distinct grant per paid pack. Display balances, reserved amounts, expiry and funding source.

- [ ] **Verify** · A purchase never resets billing dates or grants features. Spending uses earliest expiry first. Test a refund after partial consumption and a hold crossing renewal.

### 3.06 Reconcile money and rehearse recovery

**Needs** [3.05](03-billing.md#305-sell-optional-credit-packs), [1.18](01-foundation.md#118-prepare-operational-controls)  
**Work area** Finance reports, operator runbook and payment sandbox

Match settlements, invoices and ledger daily. Handle disputes and refunds with compensating entries. Freeze disputed deficits, investigate ambiguous payments and redact exports.

- [ ] **Verify** · A simulated duplicate refund and settlement mismatch are resolved without data loss. A restricted operator can trace an invoice without seeing credentials.

## Exit check

Use [0.03 and 0.08](00-validation.md) plus the [release checklist](../ops/release.md) before the first paid transaction. Test the selected gateway in its sandbox separately from CI. Record the permitted markets, fees and support contact.

[Next phase → Social](04-social.md)
