# Phase 8 · Handle product comments safely

[Progress](../../PROGRESS.md) · [Docs map](../index.md) · [Roadmap](../../ROADMAP.md) · [Setup](../ops/setup.md) · [Ticket rules](../../ROADMAP.md#how-to-use-the-tickets)

**Reads** [Comment automation](../specs/engineering.md#premium-comment-automation) · [UI/UX](../specs/ui-ux.md)

**Pro only.** Start with drafts. Apply the [reply policy](../specs/engineering.md#premium-comment-automation) separately from social publishing permissions.

### 8.01 Receive authorized comments

**Needs** [4.03](04-social.md#403-publish-and-recover-per-destination), [1.12](01-foundation.md#112-protect-credentials-and-incoming-events)  
**Work area** Webhook inbox and social adapter

Obtain channel-specific permissions, verify the event and resolve its installation, destination and product mapping. Minimize and expire comment data. Handle edits, deletion, duplicates and self-replies.

- [ ] **Verify** · Wrong workspace, revoked scope and duplicate events cause no processing. A greeting alone triggers neither inference nor a reply.

### 8.02 Triage and notify

**Needs** [8.01](08-inbox.md#801-receive-authorized-comments), [1.17](01-foundation.md#117-deliver-notifications)  
**Work area** Intent classifier, notification rules and inbox

Prioritize buying intent and separate product questions, support, praise and spam. Default to bounded local rules until a funded classifier is approved. Keep private comments out of alerts.

- [ ] **Verify** · A comment burst cannot drain a wallet or flood email. A Hot Buyer alert works with automation disabled. Non-Pro access is denied.

### 8.03 Draft answers using verified facts

**Needs** [8.02](08-inbox.md#802-triage-and-notify), [2.07](02-studio.md#207-draft-product-and-website-copy)  
**Work area** Reply task, product facts and reviewer UI

Restrict answers to current supported facts. Return evidence IDs or a human handoff. Review redacted drafts with product and source context.

- [ ] **Verify** · Unsupported claims, stale facts, private orders, complaints and ambiguous variants go to humans. Screen 100 cases before expanding evaluation.

### 8.04 Send a reviewed reply

**Needs** [8.03](08-inbox.md#803-draft-answers-using-verified-facts), [1.16](01-foundation.md#116-add-reusable-approvals)  
**Work area** Approval and social dispatch

Require an owner/admin-approved reply revision. Recheck current comment, plan, destination, product facts, credential and authorization immediately before dispatch.

- [ ] **Verify** · An edited or deleted comment blocks an old reply. A timeout cannot create a second public response.

### 8.05 Enable scoped automation

**Needs** [8.04](08-inbox.md#804-send-a-reviewed-reply)  
**Work area** Owner policy, budget limits, emergency pause and gated worker

Require explicit policy approval for selected posts, topics, languages, payer, expiry and budget. Bind policy version, current facts and exact reply digest to each send. Pause on downgrade, disconnect or repeated error.

- [ ] **Verify** · Test workspace and global stop controls, policy revocation, per-user and daily caps and handoff on uncertainty. Remain draft-only until the release gate passes.

## Exit check

Evaluate at least 200 labeled cases, report coverage and require at least 98% correct among automatic candidates with zero critical false claims or private disclosures. Inspect the first 100 suggestions manually. Release to an allowlist, monitor and pause on any critical error.

[Next phase → Agency](09-agency.md)
