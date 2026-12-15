# Phase 4 · Publish and manage social posts

[Progress](../../PROGRESS.md) · [Docs map](../index.md) · [Roadmap](../../ROADMAP.md) · [Setup](../ops/setup.md) · [Ticket rules](../../ROADMAP.md#how-to-use-the-tickets)

**Reads** [Product](../specs/product.md#what-the-customer-sees) · [Social & catalog adapters](../specs/engineering.md#social-and-catalog-adapters) · [Release](../ops/release.md)

Use [composer requirements](../specs/product.md#what-the-customer-sees) and the [social adapter rules](../specs/engineering.md#social-and-catalog-adapters). Keep all external publishing mocked in CI.

### 4.01 Connect Page and Instagram accounts

**Needs** [3.06](03-billing.md#306-reconcile-money-and-rehearse-recovery), [1.12](01-foundation.md#112-protect-credentials-and-incoming-events)  
**Work area** SocialChannelPort, Settings and OAuth callback

Display prerequisites before authorization. After consent, queue verification of Page tasks, granted scopes, professional status and linkage. Show reconnect and per-channel limits.

- [ ] **Verify** · Wrong OAuth state, expired tokens, missing permissions and excess accounts fail safely. Disconnect cancels queued use.

### 4.02 Compose and approve a photo post

**Needs** [4.01](04-social.md#401-connect-page-and-instagram-accounts), [1.16](01-foundation.md#116-add-reusable-approvals)  
**Work area** Social Posts, product shortcuts and assets

Reuse media, write channel captions, link a product optionally and preview crops. Create a separate approval digest per destination. Notify reviewers.

- [ ] **Verify** · Editing one caption invalidates its approval. Confirm a valid solo flow and a contributor review flow. Existing approved snapshots remain immutable.

### 4.03 Publish and recover per destination

**Needs** [4.02](04-social.md#402-compose-and-approve-a-photo-post)  
**Work area** Worker, delivery records and channel adapters

Persist upload and container IDs. Send only after final checks. Verify remote results, show links and classify failures and unknown outcomes.

- [ ] **Verify** · One successful channel stays live when another fails. A timeout after acceptance never causes a blind second publish.

### 4.04 Manage live posts

**Needs** [4.03](04-social.md#403-publish-and-recover-per-destination)  
**Work area** Post library, capability checks and worker

Support authorized changes and deletion where tested by version and format. Require an explicit preview, approval and confirmation. Offer native links or a new draft where unsupported.

- [ ] **Verify** · Archive is local. Revoke permission after approval and verify no remote mutation. Never delete and repost silently.

### 4.05 Hand off to WhatsApp

**Needs** [4.02](04-social.md#402-compose-and-approve-a-photo-post)  
**Work area** Web share flow, preview and download

Offer approved media through device sharing where supported. Provide caption copy and download fallback. The customer chooses the final recipient.

- [ ] **Verify** · Cancel and unsupported-browser cases are safe. A handoff never becomes a confirmed publication or AI charge.

### 4.06 Build ordered multi-image posts

**Needs** [4.03](04-social.md#403-publish-and-recover-per-destination)  
**Work area** Slide editor, channel validation and adapters

Support keyboard and drag ordering, per-channel restrictions and persistent child IDs. Treat Instagram carousel and Facebook multi-photo formats separately.

- [ ] **Verify** · Reordering invalidates approval. One invalid or missing slide prevents final dispatch. Disable unsupported combinations per channel.

### 4.07 Generate a campaign pack

**Needs** [4.02](04-social.md#402-compose-and-approve-a-photo-post), [2.08](02-studio.md#208-create-articles-and-combined-briefs)  
**Work area** Campaign task, hold allocation and drafts

Create teaser, launch and last-chance drafts from one brief. Support the four goals, an optional description and a breakdown of separately priced outputs. Keep publishing manual.

- [ ] **Verify** · The default example costs 27. A quoted optional field is additional. A failed child can retry independently. Each post requires its own approval.

### 4.08 Measure the paid pilot

**Needs** [4.04](04-social.md#404-manage-live-posts), [4.05](04-social.md#405-hand-off-to-whatsapp), [4.06](04-social.md#406-build-ordered-multi-image-posts), [4.07](04-social.md#407-generate-a-campaign-pack)  
**Work area** Founder and developer · pilot report

After access and release checks, observe five authorized merchants. Track time saved, usable outputs, costs, support work, repeated use and renewal. Record which channels remain unavailable.

- [ ] **Verify** · Compare against four completions, median time halved, three renewals and zero unauthorized actions. Investigate every safety failure before widening.

## Exit check

Use [0.04](00-validation.md), actual app review status and the [release checklist](../ops/release.md) before enabling customer accounts. If Meta is delayed, pilot downloads and writing first. Continue commerce work without claiming live social support.

[Next phase → WooCommerce](05-woocommerce.md)
