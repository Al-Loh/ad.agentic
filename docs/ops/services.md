# Service accounts and external approvals

[Local setup](setup.md) · [Phase 0 tickets](../tasks/00-validation.md) · [Deployment checklist](release.md)

**Start with enquiries and test assets.** An account is needed only when its integration is being tested outside the local mock suite. This checklist does not authorize purchases, live data transfers, public posts or merchant charges.

| When | Founder prepares | Developer proves |
| --- | --- | --- |
| Now | Five merchant candidates, workflow examples, business identity and payment questions | Cost worksheet, permission matrix and test plan |
| Before external AI tests | Approved budget and rights-cleared samples | Private media handling and actual cost per usable result |
| Before staging | Domain control, hosting account, email sender and recovery access | HTTPS, backups, secret separation and restore |
| Before billing | Eligible merchant account and agreed commercial policies | Checkout, signed events, refunds and reconciliation |
| Before live integrations | Developer accounts, disposable shops, test destinations and policy pages | Approval, revocation and recovery for each operation |

## Account ownership

- [ ] Use a founder-controlled business address. Enable MFA, record account owners and store recovery codes separately.
- [ ] Keep a private register with service, owner, environment, permitted tasks, monthly cap, renewal date, support contact and secret-manager reference. Keep actual credentials and verification documents out of Git, chat, tickets and screenshots.
- [ ] Separate development, staging and production. Grant only required access, document revocation and test it. Keep external credentials out of ordinary CI jobs.
- [ ] For each dependency, record **unknown**, **sandbox verified**, **approved** or **blocked**, who checked it, when and what evidence supports the status. Only switch on the verified operation.

## Merchant discovery

1. Recruit five likely pilots from ten interviews. Include a seller without a store and someone who reviews work prepared by a teammate.
2. Ask each to demonstrate a recent launch. Record time spent, existing tools, revisions, monthly volume, language, store type and who can approve changes.
3. Arrange a consented test set. Separate permission to use an image in a prototype from permission to send it to a named external AI provider. Use synthetic material until authorized.
4. Compare the same workflow after the prototype. Record whether the user could finish unaided and where they left the app.

## Payments

**Owner** · Founder, with developer support for sandbox checks. Start enquiries during [0.03](../tasks/00-validation.md#003-qualify-checkout-and-settlement).

- [ ] Prepare the entity's registration country, legal name, product description, anticipated volume, bank settlement details and a test pricing page. Provide sensitive documents only through the provider's verified onboarding portal.
- [ ] Verify availability for the actual entity. Check [Stripe country eligibility](https://stripe.com/global), an eligible merchant of record and [Safepay](https://getsafepay.pk/pricing). The customer's country and the seller's eligibility are separate checks.
- [ ] Request written answers on international cards, recurring consent, PKR and USD settlement, exchange fees, reserves, taxes, refunds, disputes and whether credit packs are supported.
- [ ] Choose one billing source per subscription. Verify [Shopify distribution and billing requirements](https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements) separately.
- [ ] Configure the sandbox's hosted checkout return and signed webhook using exact URLs supplied by the implemented API. Store the signing secret in staging. Test success, duplicate event, failed renewal, delayed settlement, refund and cancellation.
- [ ] Decide upgrade credit deltas, grace access, handling of unused packs and the maximum trial spend. If recurring access is unavailable, approve a clearly labeled prepaid alternative or defer sales.

**Ready when** a sandbox invoice can be matched to one grant, a reversal and a support record. Production additionally needs an eligible account and verified settlement path.

## AI services

**Owner** · Founder approves spend and data use. The developer runs controlled evaluations separately from automated tests.

1. Create restricted test projects for the [writing](https://developers.openai.com/api/docs/pricing) and [image](https://fal.ai/docs/documentation/model-apis/pricing) candidates. Set alerts, a low provider budget where supported and an application-side hard stop. Confirm account funding, region, usage rights, model-specific terms and data handling.
2. Use harmless synthetic media first. For fal, configure [private access](https://fal.ai/docs/documentation/model-apis/file-access-controls) on inputs and generated outputs separately. Disable request payload storage and set short [media expiry](https://fal.ai/docs/documentation/model-apis/media-expiration). Verify anonymous access fails, the worker can finish the chain and deletion works.
3. Estimate costs using actual endpoint IDs and dimensions for each target ratio. Confirm a spend limit **before** any paid run. Start with a small sample. Proceed to the [full benchmark](../specs/ai-providers.md#proposed-pilot-gates) only for candidates that pass.
4. Record model, dimensions, payable units, retries, latency, flag reason, delivery status and invoice amount. Keep raw customer data out of the report. Compare the total cost of all attempts divided by delivered results to the [review table](../archive/planning-review.md#1-does-the-new-rate-card-work).
5. Test the cutout, scene and local composition together. Check readability of small labels, transparency, original product pixels and absence of transferred branding. Disable combinations that fail privacy, safety or margin checks.
6. Keep BYOK disabled until a supported authorization flow is verified. Test [OpenRouter OAuth](https://openrouter.ai/docs/guides/overview/auth/oauth) with one consenting member, workspace and approved model. Verify revocation and that another teammate cannot spend the authorization.

## Social accounts

- [ ] Prepare a developer app, project-controlled test Facebook Page, linked professional Instagram account and authorized testers. Use the [Meta onboarding guide](https://developers.facebook.com/docs/instagram-platform/instagram-api-with-facebook-login/get-started/).
- [ ] Prepare accessible privacy, data-deletion and support pages. Register exact HTTPS callback and webhook URLs from staging. Keep an inventory of verified scopes and API versions.
- [ ] Connect a test account with the minimum permissions. Confirm the returned Page tasks, Instagram linkage and granted permissions after OAuth. Request comment capabilities separately.
- [ ] Record evidence for a single image, Instagram carousel, Facebook multi-photo post, edit, delete, reply, partial failure and revocation. Keep unsupported operations disabled. Use test-only destinations with manual authorization for external trials.
- [ ] Prepare reviewer instructions and demonstration material for required access. For WhatsApp, test the device share sheet, cancellation, copy and download on a phone. Initial handoff requires no automated messaging integration.

## Commerce

| Service | Prepare | Check before enabling writes |
| --- | --- | --- |
| [WooCommerce](https://woocommerce.com/document/woocommerce-rest-api/) | Disposable HTTPS WordPress store, dedicated integration account, read-only credentials, backups and test products | WordPress media access separately, HTTPS and redirect handling, variant mapping, approved test write and restore |
| [Shopify](https://shopify.dev/docs/apps/build/dev-dashboard/development-stores) | Partner/developer access, development store, app configuration, exact callbacks and billing decision | Authorized scopes, privacy events, install/uninstall, channel-specific visibility, test billing and restore |

Use a simple product, one with shared variant photos, an unpublished draft and a duplicate SKU in a second store. Add enough records for two pages. Change one product during review. Check that unrelated store edits survive. Connectivity checks stay read-only. Only run write probes with explicit authorization against disposable data.

## Evidence to carry into the roadmap

Copy one row per integration or decision into a private working register. Summarize only non-sensitive results in the relevant ticket.

| Date | Task ID | Route or service | Status | Evidence location | Cost or limit | Next owner and action |
| --- | --- | --- | --- | --- | --- | --- |
| YYYY-MM-DD | 0.03 | Payment candidate | Unknown | Private reference | Pending | Founder to verify payout eligibility |
