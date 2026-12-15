# ad.agentic product and business plan

[Original request](../archive/original-prompt.md) · [Catalog workflows](catalog.md) · [Engineering and security](engineering.md) · [Delivery and launch](../../ROADMAP.md)

The four monthly tiers and limited trial are the agreed planning baseline. Revisit prices and allowances at deployment using measured costs. The original nine features remain in scope, with AI writing added. Paid advertising is outside this plan.

## Who pays and why

Business owners who struggle to promote their business often have to choose an AI tool for photos, another for writing, and then copy the same details into each one. ad.agentic lets them describe the business once, choose what they want to make and review everything together. The platform chooses a suitable model for each task.

Start with small product businesses because one product gives us a concrete way to test the entire workflow. A store connection is optional. A service business can start with a description and a photo. Pakistan is the initial payment constraint. Design for international customers from launch and verify checkout coverage market by market.

## Task-specific AI capabilities

The product has no general chatbot. Customers choose a task and supply a brief through the same editor from any entry point. Free-form instructions can refine the selected task. They cannot change the task, start an unrelated conversation or authorize a live action. A project can bundle multiple explicitly selected tasks.

| Task | Required context | Result |
| --- | --- | --- |
| Edit background | Product photo plus instructions, style or reference | One edited photo per selected input |
| Adapt format / aspect ratio | Existing or edited product photo and target ratios (`1:1` Store, `4:5` IG Feed, `9:16` Story/WhatsApp Status) | Channel-ready resized variants via deterministic crop/pad (0 credits) or AI background outpaint |
| Write or rewrite listing copy | Product facts and selected field | Proposed title, description or image alt text |
| Create website copy or SEO metadata | Business or product brief and target page | Selected copy or metadata fields |
| Draft an article or revise a section | Topic and business context or selected text | Article draft or replacement section |
| Write captions | Selected channels and subject | One caption set for the chosen channels |
| Campaign Launch Pack | Selected product, campaign goal (New Arrival, Flash Sale, Seasonal, Restock) and one offer brief | Coordinated 3-post mini-campaign (Teaser, Launch Day, Last Chance) with tailored visuals, channel captions and optional store description snippet as independent editable drafts |
| Answer a product comment (Pro) | Eligible incoming comment on a linked post and verified facts | Scoped reply draft, authorized automatic reply or human handoff |

Show missing fields and examples inline. A standalone “Hello, how are you?” in the article brief gets a fixed hint such as “Enter a topic and audience, for example choosing a watch for a first-time buyer.” Keep the draft intact. Accept a relevant request like “Open the bakery caption with Hello, Lahore!” A greeting inside marketing copy is valid. Do not use keyword bans or open a chat thread.

Proposed charging rule — reject obvious off-topic input before generation. No platform credits for guidance, blocked outputs or failed generations. Show the quote before generating or regenerating. BYOK providers may bill calls already made even when the result is withheld. For automated replies the owner confirms the rate, payer and spending cap when enabling the policy.

## First session

A bakery owner uploads a cake photo, enters the available sizes and pickup details, and selects a cleaner photo, Instagram caption, Facebook post and a website article. The brief highlights missing facts in one form, then shows a cost breakdown and one Generate button. The owner can revise just the article without paying for another image. They download the photo, copy the article and approve the social posts individually.

Measure time from brief to usable outputs, how often owners leave for another AI tool, and how many return for a second project. Count success even when a customer only needs website content.

## First-run setup and reusable assets

Ask a few skippable questions and save the answers as an editable workspace Brand Kit.

- What do you sell, who buys it and which languages do they use?
- How should your business sound? Give an example or words to avoid.
- Which colors, logo and example photos represent your brand?
- Which facts and claims are approved for reuse?

Show what will be used for each project. Allow overrides without changing defaults. Let customers name a saved style, including instructions, framing and an optional approved reference. Preview and reuse it on one product or a batch. Saving and selecting a style never starts a paid job.

Every plan includes **Add product** without a website. Start with a name, optional category, details and photos. Show **My products** alongside connected stores. A local product can have drafts, images, blog articles and social posts without a public URL. Never create a remote listing implicitly.

Save every usable AI image in the workspace library even when the customer abandons a product edit. Offer **Download**, **Use in post**, **Share** and **Use on product** independently. Reusing a file costs no generation credits. Changing or undoing a listing leaves the library image and existing social posts intact.

For example, a watch seller adds one photo, applies a saved studio style, posts the result on Instagram and Facebook, and shares it through WhatsApp without changing the listing. For WhatsApp, prepare the image and caption, offer **Copy caption** and open the device share sheet on supported devices. The customer chooses WhatsApp and completes sending. Provide download and copy fallback. Do not claim delivery, automatic Status posting or automatic messaging.

## What the customer sees

1. **Account and workspace (3, 8).** Sign up, verify email, sign in, recover access, sign out on this device or everywhere. Create a workspace or accept an invitation. A persistent workspace selector shows which business owns every asset and connected account. Owners see seat and usage limits before inviting people.
2. **Image Studio (1).** Upload a JPEG, PNG or WebP or select a catalog image. Choose a background preset or describe a scene. Show the estimated credit charge or named customer key before submission. Preserve the original. Show versions side by side at full resolution, including labels and edges. Allow retry, download or selection for a draft. Offer one-click **Multi-Format Export** (`1:1` Store, `4:5` IG Feed, `9:16` Story / WhatsApp Status) via zero-credit smart crop/pad or quoted AI background outpainting so one product photo fits every channel cleanly. Flag uncertain masks, especially glass, hair and reflective packaging. Never silently regenerate the product itself.
   - **Writing.** Save a business profile with tone, audience and verified facts. Use it with a project brief to draft captions, product descriptions, website copy or a blog outline and article. Let users edit, shorten, regenerate a section, compare versions, copy plain text or download Markdown. Flag missing facts and avoid invented prices, testimonials and claims. Website publishing stays manual for the first release.
   - **Model choice.** Default to automatic selection by task. Show the provider, payer and estimated charge before running. Advanced users can choose compatible models and authorized funding sources where supported. A failed step retains all successful work.
3. **Composer and post library (2, 6).** Select an image and destinations, optionally linking a product. Write separate captions, preview channel crops and submit for review. Support single-image posts, a **Multi-Slide Carousel Builder** (with smart defaults such as Hero shot → Detail/Close-up → Specs/Care → CTA plus full user customization) and **Campaign Launch Packs** (choose a product, a campaign goal like New Arrival, Flash Sale, Seasonal or Restock, and one short offer brief to generate a coordinated 3-post Teaser → Launch → Last Chance draft sequence under one upfront credit quote, where each post can be edited, approved or discarded independently) for Facebook Pages and linked Instagram professional accounts. Include a guided Meta onboarding flow with pre-flight checks verifying Page roles, Instagram Professional account status and Page-to-Instagram linkage after OAuth consent and before enabling the connection. Display each destination's status, live link where available, errors and reconnect action. A successful channel stays published if another fails.
4. **Manage posts (6).** Edit or discard local drafts freely. Changes cancel pending approval. For live posts show only verified actions for the account, format and API version. Preview the exact change or deletion and require confirmation per destination. If unsupported, offer a direct link for native editing or a new draft. Never silently delete and repost. Archiving locally leaves live content untouched. Initially track posts created here.
5. **Billing and keys (4, 9).** Show subscription, renewal date, remaining and reserved credits, usage by member, receipts, cancellation and key status. Platform-funded and bring-your-own-key (BYOK) jobs share the studio. Customers choose the payer explicitly. Explain that their AI provider bills BYOK calls separately and the software subscription still covers seats, storage and workflows.
6. **Catalog (7).** Connect Shopify or WooCommerce on WordPress, running automated **connection health diagnostics** (checking HTTPS/TLS, REST reachability, auth-header passthrough, media upload permissions and WAF/security-plugin blocks) with clear remediation steps. Import all accessible products and variants with pagination, progress and per-item errors. Run a zero-credit **Catalog Health Audit** after sync to flag missing alt text, thin descriptions, missing or low-resolution images and inconsistent backgrounds, linking directly to individual or bulk AI fixes. Filter by store, status and last sync. Keep identical SKUs from separate stores distinct. Filter by category and collection. Edit title, description and alt text, replace an image manually or generate individual and bulk background edits. Open the Content tab to draft a blog. Show gallery order, variant associations and proposed changes. Approval queues automatic write-back to that exact product. Verify the result and offer restoration of the previous gallery after a fresh review. Owners and admins can change storefront visibility separately where supported. Price, stock, SKU and URL remain read-only.
7. **Comment inbox (5).** On the premium tier, connect permissions, link a post to products, and choose draft-only or explicitly enable automatic replies for selected posts. Include **Comment Intent Triage** to classify incoming comments into Buying Intent (“Hot Buyer”), Product Question, Support/Complaint, Praise or Spam, surfacing Hot Buyers at the top of the Inbox with one-click reply drafts even when automatic replies are off. Show the source facts, comment, proposed reply and handoff reason. Start with factual questions about materials, dimensions and care. Escalate ambiguous variants, stale facts, complaints, private order questions, price promises and uncertain answers. Provide an immediate pause switch.
8. **Notifications.** Provide an in-app notification center and configurable email alerts when a draft awaits review, a queued or approved publish/store write fails, a catalog conflict requires resolution, or a Pro comment triggers a Hot Buyer alert or human handoff.

Example acceptance scenario — A contributor edits a shoe photo. An admin approves both social posts. Facebook succeeds and Instagram loses authorization. Reconnecting retries only Instagram. If the same gallery slot changed while the edit was a draft, show the new image before approval. The reviewer can choose to overwrite it. Social approval never grants gallery approval.

## Packaging experiment

| Monthly subscription | Starter | Growth | Team | Pro |
| --- | ---: | ---: | ---: | ---: |
| Price in USD | $10 | $25 | $50 | $100 |
| Seats including owner | 1 | 1 | 5 | 15 |
| Monthly shared AI credits | 250 | 650 | 1,400 | 3,000 |
| Connected stores with approved updates | 0 | 1 | 2 | 3 |
| Images per bulk edit | — | 15 | 50 | 100 |
| Facebook Pages and Instagram accounts per channel | 1 | 1 | 3 | 5 |
| Team roles and review queue | No | No | Yes | Yes |
| AI comment drafts and opt-in automatic replies | No | No | No | Yes |

Starter serves independent creators. Growth adds store sync and batch editing for solo merchants. Team supports collaboration and Pro adds comment automation. Growth's one account per social channel is a working assumption. All paid tiers include standalone products, Brand Kit, saved styles, the asset library, writing, image editing, automatic model selection, BYOK for approved connections when available, social post management and WhatsApp sharing. Owners can self-approve. Every live action requires approval. BYOK removes platform inference charges while keeping plan, safety, storage and concurrency limits.

**Agency / Multi-Client Mode (planned expansion tier).** Support freelancers and agencies managing multiple client brands under one consolidated billing account while keeping each client's workspace, assets, Brand Kit and connected accounts strictly isolated. Include scoped, expiring **Magic Approval Links** so an agency can share a specific post or product revision with an external client for one-click *Approve* or *Request changes* without requiring the client to hold a paid workspace seat or navigate the full dashboard.

### Trial and credits

Offer a seven-day trial after email verification, one workspace and **50 credits** without a payment card (enough for 4–5 standard background edits plus captions and an article so merchants can experience the full workflow even if a photo needs a retry). No permanent free tier, bulk editing, automated replies or automatic conversion. Show the expiry date and remaining balance. Limit repeated signups and apply a global trial budget. At the target cost ceiling, 1,000 fully used trials consume roughly $400–$500 in direct AI spend before other costs.

Monthly credits expire at renewal. No automatic overages. Offer optional packs of 100 for $5, 500 for $20, 1,000 for $35 or 2,500 for $80. Target 12 months of validity for purchases subject to review. Spend the earliest expiring credits first. Show expiry, renewal amount and checkout currency before payment. Cancel subscriptions at period end. Decide treatment of unused purchased credits after cancellation before selling packs.

### Working AI rate card

Use the pay-as-you-go [provider pilot defaults](ai-providers.md) for planning. Image rates assume 80% first-pass usable results under pay-as-you-go pricing (no monthly capacity minimums). Include **one free regeneration** when the system flags an uncertain mask or edge, with its real cost included in the benchmark. Treat the [rate ceilings](../archive/planning-review.md#1-does-the-new-rate-card-work) as release checks for each model and size. Reprice after testing. Start with platform funding and pilot individual OpenRouter authorization separately. Do not assume a personal authorization covers a team.

| Task | Credits |
| --- | ---: |
| Title, caption set, SEO metadata, alt text or description rewrite | 1 each |
| Background removal (cutout only) | 2 |
| Standard article | 3 |
| AI aspect-ratio outpaint (`1:1`, `4:5`, `9:16` background extension; deterministic crop/pad is 0 credits) | 4 |
| Standard AI background replacement | 8 |
| Premium article | 10 |
| Premium scene / heavy relight / 2K+ within the product photo editor | 16–20 |

For example, one standard background edit (8), caption set (1) and standard article (3) use **12 credits**; a 3-post Campaign Launch Pack with 3 standard visuals and 3 caption sets uses **27 credits**. Select a compatible model automatically. Offer Standard and Premium only where tests show meaningful quality differences. Quote a single exact amount before generation. Meter Pro replies individually or in bundles against an owner-approved budget. Benchmark reply costs before enabling paid automation.

Target $0.008–$0.01 of direct AI expense per credit. Start with the estimated cost per operation times 1.25 divided by $0.01, rounded up to whole credits. Set simple published rates after measuring overhead. Aim for 70–80% direct AI margin on subscriptions at full use. Check packs independently because volume discounts and fixed transaction fees change their margins.

### International pricing

Use a common USD reference price initially. Confirm merchant eligibility, recurring payments, supported currencies, settlement, taxes and refunds per market before offering checkout. Display a fixed local renewal amount where local currency is used. Currency conversion and regional discounts are separate decisions.

Defer country discounts until deployment costs and pilot data are available. Test Pakistan and India separately alongside the US and individual European markets. Compare paid conversion, retained subscribers, usage, local fees, FX and support costs. Required customer volume multiplier equals current contribution per subscriber divided by discounted contribution per subscriber. If contribution falls from $8 to $5, a market needs 60% more retained subscribers to break even on the change. Higher volume cannot offset negative contribution per sale.

## Economics and validation

- Interview ten owners, including businesses without online stores. Ask which AI tools they switch between and why. Ask them to demonstrate the last product launch, count revisions, time each step, show the payment method they can use and identify who can authorize posts. Recruit five for a hands-on pilot with rights-cleared photos.
- Compare factual accuracy, editing time and tone on writing tasks. Compare background quality on 50 varied images. Count rejected results and retries in cost per accepted image. Measure cost by provider, resolution and FX rate, including failed calls, storage, transfer, moderation and support.
- For a plan price P excluding tax, percentage gateway fee f, fixed fee b and monthly variable cost C, contribution is P × (1 − f) − b − C. For target contribution margin m, minimum P is (b + C) / (1 − f − m) when the denominator is positive. Include expected refunds and dispute losses in C. Test full allowance consumption and an FX shock before quoting prices.
- At a proposed 60% contribution margin, total variable expenses including fees must stay within $4, $10, $20 and $40 per month respectively. Deduct non-AI costs first. Divide the remainder by included credits to find the maximum affordable cost per credit. Check the most expensive allowed usage mix on each tier before promising quotas.
- Sell the pilot directly through merchant communities and store implementers. Show a consented before-and-after example. Ask for a paid renewal after one cycle. Track acquisition cost including founder time, monthly contribution per account, payback months, churn and reasons for cancellation.
- Proposed pilot gates — four of five merchants produce a usable image and written asset from one brief without another AI tool, median time falls by half, three pay for another month, and no unauthorized live actions occur. Treat this small sample as a signal. Review weekly paying workspaces exporting or publishing content, rejection rate, payment failures, support time and margin by cohort. Keep captions, photos and comments out of analytics.

## Integration decisions that affect sales

- Meta connections require delegated authorization. For the proposed Facebook Login flow, require a Page for Page publishing and a linked professional account for Instagram publishing. Store connections are optional. Validate actual permissions and review requirements before advertising live management or replies. See [Meta Instagram collection](https://www.postman.com/meta/instagram/documentation/6yqw8pt/instagram-api) and [Page feed](https://developers.facebook.com/docs/graph-api/reference/page/feed/).
- Payment gateway selection remains TBD with a strong preference for an international gateway (such as Stripe or an international Merchant of Record) to support global cards, recurring subscriptions and tax compliance from launch. Keep billing behind a provider-agnostic adapter so a local Pakistan gateway (such as Safepay, whose [pricing page](https://getsafepay.pk/pricing) advertises recurring debit and checkout under its [merchant agreement](https://getsafepay.pk/legal/content/services-agreement)) can be used as a fallback or paired for local PKR payments. Confirm merchant eligibility, supported recurring instruments, settlement currency, fees, reserves, refunds, disputes and webhook behavior in writing before launch. If recurring access is delayed on any gateway, offer explicitly prepaid 30-day access via hosted checkout with renewal reminders and never represent it as auto-renewal.
- [Shopify App Store requirements](https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements) generally require Shopify billing for app charges unless Shopify grants an exception. Confirm distribution, payout eligibility and treatment of existing subscribers before development. Use one billing source per subscription and prevent double charges. Start WooCommerce first if this remains unresolved. The gateway a merchant uses to sell goods is separate from how we bill for software.

## Proposed navigation

Give each task one editor with two ways to start. From Products, preselect the product, variant, image and relevant facts. From the sidebar, start from scratch or select products. Opening a draft either way resumes the same work. Preserve the return path, catalog filters, unsaved changes and selection.

| Sidebar | What belongs here |
| --- | --- |
| Dashboard | Resume drafts, review pending work, resolve failed jobs, see Catalog Health Audit highlights and monthly activity |
| Products | Local and imported listings, store filters, Catalog Health Audit checklist, bulk selection, product changes and history |
| Image Studio | Single and batch edits, uploads, references and saved styles |
| Writing | Content library for articles, listing copy, captions, SEO metadata and website copy, with a new draft action |
| Assets | Search, download and reuse uploaded and generated media |
| Social Posts | Single-image and multi-slide carousel composer, Campaign Launch Packs, review drafts, approve, publish and manage live posts |
| Inbox | Comments, Hot Buyer intent triage, suggested replies, human handoffs and pause controls when enabled |
| Brand Kit | Business context, voice, logos, colors, approved facts and reusable styles |
| Settings | Connections and store diagnostics, people and permissions, notification preferences, AI defaults, key management, spending controls, billing and usage |

Group Image Studio, Writing and Assets under Create. Group Social Posts and Inbox under Social. Keep the workspace switcher at the top of the sidebar (including Agency multi-client switching when enabled), the notification bell in the utility header, and Brand Kit, Settings and credit balance at the bottom. Collapse to a drawer on small screens. Keep provider names and individual AI actions out of navigation. Hide inaccessible admin controls and unavailable Inbox features.

**Product editor.** Keep Details & Images, Content and History. Put Edit with AI beside each image and Rewrite beside the description. Open short edits inline. Open full articles and social posts in their shared editors with a visible product link and Back to product. Content shows drafts and published work linked to this product.

**AI controls.** Use the workspace default automatically. Show payer, credit quote or provider billing notice and an optional model override next to Generate. Keep permanent defaults, keys and budgets in Settings. Offer a contextual link to connect an account or fix a missing key, then return to the draft.

**Dashboard.** Lead with items needing attention and recent drafts. For the current billing period show available and reserved credits, completed image edits and confirmed social publications by destination. Link each count to filtered records. Count a post delivered to two destinations as two publications. Exclude WhatsApp handoffs. Show subscription charges and usage detail only to authorized users. Report BYOK activity separately and do not infer the customer's external invoice. New workspaces get Add product, Upload image and Start writing shortcuts in place of empty charts.
