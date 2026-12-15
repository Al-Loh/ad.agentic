# Products, image editing and blog drafts

[Business plan](product.md) · [Security design](engineering.md) · [Roadmap](../../ROADMAP.md)

## Products is the starting point

Use a searchable grid by default because most decisions are visual. Offer a compact table for comparing SKUs, variants and sync errors. Keep the same selection and filters when switching views or returning from an editor. Illustrative desktop layout follows.

```
Products                                     [Add product] [Connect store]
[All stores ▾] [Category ▾] [Collection ▾] [Status ▾]     Grid | Table
[Search name or SKU                              ]  Last sync 8m ago

☑ Watches ×     24 results       2 selected    [Edit images together]

☑ North · Shopify        ☑ South · WooCommerce    ☐ North · Shopify
┌──────────────────┐     ┌──────────────────┐     ┌──────────────────┐
│   Watch photo    │     │   Watch photo    │     │   Watch photo    │
└──────────────────┘     └──────────────────┘     └──────────────────┘
Classic 38 mm            Classic 42 mm            Sport 40 mm
WC-38 · 3 variants       WC-42 · 2 variants       WS-40 · 1 variant
Synced                   Draft saved              Store changed
[Edit product] [•••]     [Edit product] [•••]     [Edit product] [•••]
```

Make the photo and title open the editor. Reserve the checkbox for selection and the menu for secondary actions such as View in store, Create blog and History. On mobile use a filter drawer and a sticky selection bar. Provide accessible labels, keyboard selection and text status alongside color. Empty states distinguish no products yet, import in progress and no matches.

- Include local products on every plan, even without a website. Group the store picker by platform, then actual shop. Show combined results by default. Keep published, draft and archived store visibility separate from local sync and review status.
- Import [Shopify category and collections](https://shopify.dev/docs/api/admin-graphql/latest/objects/product) separately. A seasonal collection can include watches and bags. Preserve [WooCommerce categories](https://developer.woocommerce.com/docs/apis/rest-api/v2/products) including multiple memberships and hierarchy where available. Show Uncategorized for missing data.
- Allow an owner to map several store categories to a local group like Watches without renaming anything remotely. Keep original IDs scoped to the store. Count each product once per result even if it matches several categories. Never merge products by name or SKU. Defer automatic category assignment.
- Report missing images, disconnected stores, read-only connections and last successful sync. Include an automated **connection health diagnostic** for connected stores (especially self-hosted WooCommerce/WordPress) to surface blocked REST endpoints, stripped auth headers, WAF/Cloudflare challenges, slow timeouts or missing media-write permissions with actionable fix steps. Show partial results during import and disable Select all matching until the import completes.

### Catalog health audit

After importing or syncing a catalog, run a deterministic, zero-credit audit over the workspace's products and present an actionable checklist grouped by issue type:

- **Missing alt text** on primary or gallery images.
- **Thin or missing product descriptions** (below a configurable word threshold).
- **Missing or low-resolution product images** (below recommended storefront/social dimensions).
- **Visual/background inconsistencies** across a category or collection (e.g. mixed aspect ratios or cluttered/non-uniform backgrounds flagged via lightweight local heuristics).

Clicking any audit item filters the product grid to the affected listings so the owner or contributor can fix them individually or select them for a quoted bulk AI edit or copy rewrite. Re-audit incrementally as products sync or updates are confirmed.

## One product

Use the shared [task-specific AI capabilities](product.md#task-specific-ai-capabilities). Place **Edit with AI** beside the selected image and **Generate** or **Rewrite** beside the selected text field. Show the relevant facts, editable instructions, payer and quote. An incomplete or unrelated brief gets an inline correction without starting a conversation. Manual edits, uploads and reuse of existing assets consume no generation credits. Keep AI suggestions separate until the user applies them to the local draft.


```
← Watches    Classic 38 mm · North / Shopify     [View in store]
Details & images     Content     History         Draft saved
┌──────────────────────────┐   Title          [Classic 38 mm    ]
│ Selected gallery image   │   Description    [                 ]
│ [Compare with original]  │   Variant        [Silver ▾         ]
└──────────────────────────┘   Used by        Silver, Steel
[Main] [Side] [Back] [+]       Alt text       [                 ]
[Replace image] [Edit with AI]                  [Review changes]
```

1. Autosave private workspace drafts, with explicit revision conflict handling for simultaneous editors. Start with title, description, image replacement and alt text where supported. Keep price, stock, SKU, URL and categories read-only. Manage visibility separately. Do not publish a hidden product by saving edits. Warn if a shared image affects other variants. For unsupported shared-media edits, block the write and link to the store.
2. **Replace image** accepts an upload or existing workspace asset. Preview crop, dimensions and aspect ratio. Apply upload and content checks. No AI credit charge. **Edit with AI** opens a plain-language instruction box with optional background reference. Default to protecting the entire product. Show cost, payer and before/after zoom. Let the user choose a version or keep the original.
3. **Review changes** shows previous and proposed values, changed gallery slots, affected variants, store name and product link. Contributors submit for review. Owners or admins confirm **Apply 3 changes to North**. Approval schedules the exact revision. Generating an image, saving a draft and creating a blog never authorize store changes.
4. Apply only the approved fields to the latest store record. Last successful write wins for the same field. Never send a stale full product. Preserve untouched formatting, gallery order, variant links and unrelated edits. Verify each changed field and show partial completion.
5. **Undo** lets the reviewer select previous fields or images, preview the result and approve a new write. Display the editor, time and store. Restore from the two most recent previous states where available. Preserve library assets independently.

## Drafts, conflicts and visibility

- Autosave changed fields per editor after a short pause. Show Saving, Saved here or Unsaved with retry. Warn before leaving if changes have not reached the server. On return offer Resume or Discard. A local edit draft is separate from the store's own Draft status.
- On resume and before final review compare the draft's starting values with the latest source. Incorporate unrelated updates automatically. If the same field changed, show both versions with **Use mine** or **Keep store version**. Permit an intentional overwrite. A new reviewer choice changes the proposed revision. Apply this same review to bulk items.
- After approval, the last successful write wins even if a later external change happens before dispatch. Never guess which image to replace if a slot disappeared or variants were reassigned. Stop that item for review. Show the store's actual state after sync. Never reapply an older job just because the store subsequently changed.
- Example — the merchant changes the price in Shopify while a contributor edits a photo. The photo update leaves the new price alone. If both edit the same photo before review, the reviewer can use the new store image or replace it with the contributor's version.

### Separate store visibility control

Recommend owner/admin-only controls for individual connected products after connector testing. Keep saving and restoring content independent of visibility. Show the store's current status, the exact destination and affected channels. Require fresh confirmation, verify remotely and log the result. Never include visibility in a bulk image operation. Keep SKU, pricing and inventory read-only.

- [WooCommerce](https://developer.woocommerce.com/docs/apis/rest-api/v1/products) supports draft and publish states. Offer **Publish product** or **Move to draft** for these states only. Leave private, pending and plugin-defined states alone. Catalog visibility is a separate setting.
- [Shopify](https://shopify.dev/docs/api/admin-graphql/latest/mutations/publishablePublish) requires active status and channel publication. Show **Publish to Online Store** or **Remove from Online Store** where authorized. For drafts preview activation and every affected channel first. Do not deactivate globally to remove one channel. If impact or permission is uncertain, link to the store admin.
- Local-only products have no storefront switch. Sharing one does not create a public product page.

## Bulk image editing

Example brief — “Use the same warm ivory studio backdrop and a soft shadow under each watch. Keep the watch face, strap and logo unchanged.”

1. Select individual cards, this page or all matching products. Show exact counts by store. Freeze the selected IDs, gallery slots and source revisions. Default to one primary photo per product. Skip missing photos, ambiguous shared images and unresolved drafts with reasons. Do not include future matches.
2. Start from a saved Brand Kit style or accept free-form text, a reference image, or both. A reference supplies background, lighting and composition only. A catalog product used as reference remains unchanged unless selected as a target. Do not transfer a reference product, logo or text. Offer optional example prompts. No mandatory theme menu.
3. Preview one representative item per materially different product group. Show a maximum quote before each paid step. Reuse accepted samples. At the illustrative 8 credits per standard edit, 24 Team images cost 192 credits including one 8-credit sample. Continuing after that sample reserves 184 more. Requote if instructions or targets change. Never silently pay for a new sample.
4. Run each item independently. Show progress, reserved and spent credits, pause, cancel remaining work and retry failed items. Cancel stops undispatched work. Explain costs for in-flight calls. Bound concurrency, total spend and batch size on the server. A blocked or failed result releases its hold after reconciliation.
5. Review a contact sheet of before/after pairs, zoom, exclude, regenerate or approve selected results. Block flagged results. Save usable outputs to the library. Local products can use these images without a store. For remote updates, group final confirmation by store with exact counts. Require separate confirmation per destination. No unattended writes. Changing a result invalidates its approval.
6. Show a per-product receipt. For 20 successes, three conflicts and one failure, keep the 20 successes, resolve the three conflicts and retry only the failed operation. Retrying a store update reuses the accepted image. Restoration also requires review.

Proposed pilot limits are 15 images on Growth, 50 on Team and 100 on Pro per batch, subject to budget and load tests. Keep existing store limits. Start with primary photos only. Defer whole-gallery batches until variant safety is proven.

## Guardrails for all image paths

- Check permissions, usage limits and media ownership within the workspace. Require users to have rights to uploaded material. Apply the same safety controls to BYOK, references, uploads, samples and every batch item.
- Restrict this editor to product photography. Evaluate the instruction, target and reference together. Reject unrelated generation, sexual exploitation, deceptive impersonation, abusive content, forged endorsements, watermark removal and attempts to change product identity or falsify labels. Suggest an allowed rewrite when possible.
- Treat text in images, listings and references as data. The model receives no credentials, live-write tools or arbitrary URL access. Use the [upload and provider controls](engineering.md) before processing.
- Always alpha-composite the original product pixels over AI-generated backgrounds. Withhold a result when foreground protection fails. Compare the output with the original for changes to labels, color, count, shape and included accessories. Moderate the result before display or export. Block unsafe output, hold uncertain fidelity for review and stop on unavailable safety checks. Human approval cannot override prohibited content. Provide a review request for false positives.
- Rate-limit repeated violations across accounts and workspaces, restrict suspicious automation and retain minimal redacted audit evidence. Test reflective watches, transparent packaging, tiny text, misleading references, prompt injection and a single unsafe item in a large batch.

## Product writing and distribution

Use a **Content** tab inside the product and a workspace content library under [Writing](product.md#proposed-navigation) linking back to the same drafts. A product may have many articles. Keep drafts available even if the store disconnects. Standalone writing remains available without a store.

Choose **Create blog**, audience, language, tone and optional angle. Show the exact product facts and image version being used. Use verified store data when linked or customer-provided facts for a local product. Mark unpublished draft facts clearly. Generate an editable title, outline, article, excerpt, suggested slug, meta description, image alt text and an optional verified product link. Withhold unsupported claims. Flag changed facts and missing URLs only when a link is requested. Offer section rewrites without replacing manual edits. Do not invent reviews, certifications, discounts or specifications.

Ship **Copy formatted**, **Copy plain text**, Markdown download and separate image download first. Sanitize rich text and avoid temporary image URLs in published content. Keep copy/export available when authorization fails.

If demand warrants, add **Send as draft** for [WordPress posts](https://developer.wordpress.org/rest-api/reference/posts/), [Shopify articles](https://shopify.dev/docs/api/admin-graphql/latest/mutations/articleCreate) and [Blogger posts](https://developers.google.com/blogger/docs/3.0/reference/posts/insert). Validate draft visibility in a test account before enabling each connector. Require separate blog permissions, explicit site and blog selection, and confirmation. Store the remote draft ID and open its editor for final publication. Reconcile retries and detect remote edits. Never assume store access grants blog access. Direct public blog publishing is a later decision.
