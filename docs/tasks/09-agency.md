# Phase 9 · Manage multiple client workspaces

[Progress](../../PROGRESS.md) · [Docs map](../index.md) · [Roadmap](../../ROADMAP.md) · [Setup](../ops/setup.md) · [Ticket rules](../../ROADMAP.md#how-to-use-the-tickets)

**Reads** [Ownership & access](../specs/engineering.md#ownership-and-access) · [Product](../specs/product.md) · [UI/UX](../specs/ui-ux.md)

**Expansion tier.** Keep payment authority, workspace membership and client feedback separate. Pricing and allocation policy need founder sign-off before charging agencies.

### 9.01 Define agency ownership

**Needs** [3.06](03-billing.md#306-reconcile-money-and-rehearse-recovery), [1.10](01-foundation.md#110-apply-roles-and-invitations)  
**Work area** Founder, billing and workspace domain

Decide plan limits, the paying party, budget allocation, exit balances and transfer behavior. Model a parent billing identity with explicit tenant-scoped grants. Preserve separate workspace wallets.

- [ ] **Verify** · A payer without membership cannot read a client catalog. Test concurrent allocations, revoked funding and a departing client.

### 9.02 Switch client contexts

**Needs** [9.01](09-agency.md#901-define-agency-ownership), [2.10](02-studio.md#210-complete-the-dashboard)  
**Work area** Workspace switcher, frontend cache and billing reports

Show only authorized clients. Scope selections, names, assets, credentials, styles and notifications to the active workspace. Limit shared reporting to approved financial fields.

- [ ] **Verify** · Switch during an in-flight request. No late response, draft, private file or permission from the previous client appears.

### 9.03 Share a private review

**Needs** [9.02](09-agency.md#902-switch-client-contexts), [1.16](01-foundation.md#116-add-reusable-approvals)  
**Work area** Approval links, public shell and private media

Issue a high-entropy, hashed, expiring token for one revision and destination. Redact tokens from logs and referrers. Require recipient confirmation and an explicit submission. Show only relevant media and feedback controls.

- [ ] **Verify** · Opening a preview does not change state. A revoked, expired, replayed or edited revision cannot be approved. No broader client navigation or seat is granted.

### 9.04 Record external feedback safely

**Needs** [9.03](09-agency.md#903-share-a-private-review)  
**Work area** Approvals, audit, notification and worker

Record approval or requested changes once. Treat client sign-off as review evidence. An authorized owner/admin still approves live dispatch. Require new review on changed content.

- [ ] **Verify** · Two concurrent submissions produce one recorded outcome. An unverified name or forwarded link never grants publishing authority. Another client cannot see the decision.

### 9.05 Rehearse client exit

**Needs** [9.04](09-agency.md#904-record-external-feedback-safely), [1.19](01-foundation.md#119-implement-retention-and-account-closure)  
**Work area** Operations, billing and lifecycle tests

Exercise transfer, credit reconciliation, export, revocation, removal of links and outstanding jobs and deletion according to the agreed policy.

- [ ] **Verify** · Departing clients retain only their authorized data. No old token or outstanding job can access another workspace. Other clients keep their original balances.

## Exit check

Complete an independent review of cross-client access, approval integrity and consolidated billing. Obtain a recorded decision on pricing and delegation before release.
