# Phase 0 · Validate the launch assumptions

[Progress](../../PROGRESS.md) · [Docs map](../index.md) · [Roadmap](../../ROADMAP.md) · [Setup](../ops/setup.md) · [Ticket rules](../../ROADMAP.md#how-to-use-the-tickets)

**Reads** [Services](../ops/services.md) · [AI providers](../specs/ai-providers.md) · [UI/UX](../specs/ui-ux.md) · [Planning review](../archive/planning-review.md)

**Run alongside Phase 1.** Start with the [account checklist](../ops/services.md). Record evidence and the next decision for each item. Keep names, raw media, provider IDs, settlement documents and correspondence in private storage. Use only non-sensitive summaries in the repo.

### 0.01 Recruit five pilot merchants

**Needs** None  
**Work area** Founder · merchant interviews

Interview ten owners, including solo sellers without stores. Observe their latest campaign and capture time, tools, rework, costs, language, approval authority and preferred payment method. Obtain consent separately for media and any external processing.

- [ ] **Verify** · Five pilot candidates are identified, including a standalone seller. Summarize the baseline and first store preference anonymously.

### 0.02 Test the proposed workflow

**Needs** [0.01](00-validation.md#001-recruit-five-pilot-merchants)  
**Work area** Design · [screen patterns](../specs/ui-ux.md#core-screen-patterns)

Make a clickable flow covering local product creation, photo selection, quote, review, export and post draft. Include mobile, a failed generation and an Urdu caption. Keep live actions disabled.

- [ ] **Verify** · Record where merchants get stuck, changes to labels or navigation and time to first usable draft. Identify any onboarding blocker.

### 0.03 Qualify checkout and settlement

**Needs** None  
**Work area** Founder · [payments](../ops/services.md#payments)

Check a merchant of record and Safepay against the actual business entity. Confirm countries, renewals, local settlement, disputes, top-ups, processor fees and signed events. Decide whether to offer prepaid access if recurring approval stalls.

- [ ] **Verify** · Document a viable candidate or an explicit paid-launch blocker. Record proposed pricing markets, tax responsibility and a fallback. Keep live billing off until approved.

### 0.04 Check social and commerce access

**Needs** None  
**Work area** Founder and integrations developer · Meta, Shopify and WooCommerce

Create test assets and a capability matrix per destination, API version, operation, required scope, approval status and fallback. Identify public policy URLs and any review lead time. Determine the Shopify distribution and billing path.

- [ ] **Verify** · Show what can be tested today versus what still needs platform approval. Test accounts belong to the project and contain no customer data.

### 0.05 Verify provider privacy and rights

**Needs** None  
**Work area** Founder and developer · [provider controls](../ops/services.md#ai-services)

Record endpoint IDs, terms, processors, account eligibility, deletion behavior, age restrictions, region, supported delegation and spend caps. Check input and output access separately using harmless synthetic media.

- [ ] **Verify** · Anonymous access fails on both sides, retention and deletion are demonstrated, or the route stays disabled. Record any unconfirmed permission.

### 0.06 Benchmark image jobs

**Needs** [0.05](00-validation.md#005-verify-provider-privacy-and-rights)  
**Work area** Developer · [image economics](../archive/planning-review.md#1-does-the-new-rate-card-work)

Run an explicitly budgeted evaluation outside CI with 50 rights-cleared photos per eligible route. Include glass, fine text, reflections, each aspect ratio and reference styles. Track billed MP, mask cost, attempts, rejected outputs, turnaround and fidelity.

- [ ] **Verify** · Record first-pass success against 45/50 and zero released identity changes. Check per-output costs against the credit ceilings including a flagged retry. Disable or requote failing combinations.

### 0.07 Benchmark writing

**Needs** [0.05](00-validation.md#005-verify-provider-privacy-and-rights)  
**Work area** Developer and language reviewers · [writing](../specs/ai-providers.md#writing-and-replies)

Blind-score 20 briefs per group in English, Urdu script, Roman Urdu and mixed language. Keep source facts fixed. Include short captions, articles, uncertain facts and redirection attempts.

- [ ] **Verify** · For each supported group target 17/20 usable with minor edits and zero invented claims in delivered copy. Record token usage, latency, cost and unsupported groups.

### 0.08 Set the pilot limits

**Needs** [0.01](00-validation.md#001-recruit-five-pilot-merchants), [0.03](00-validation.md#003-qualify-checkout-and-settlement), [0.06](00-validation.md#006-benchmark-image-jobs), [0.07](00-validation.md#007-benchmark-writing)  
**Work area** Founder · pricing and operating limits

Model full use of each tier and pack, free trials, failed jobs, FX, payment costs and support. Set maximum monthly spend, per-workspace limits on uploads, storage, retained outputs, catalogs, concurrency and BYOK, plus trial and comment budgets.

- [ ] **Verify** · A versioned decision records approved task prices by provider and size, conditions for stopping spend and which features can be sold. Validate an image-heavy month and zero new sales.

## Exit check

Keep a dated decision log. A blocked provider, payment route or channel blocks its live release only. Local development can continue with mocks. Revisit pilot conversion and renewal after [Phase 4](04-social.md).

[Next phase → Foundation](01-foundation.md)
