# Architecture

## Product

A multi-tenant SaaS for marketers with three areas:

1. **Images** — text → image generation, product background swap, and masked inpainting.
2. **Writing agents** — product descriptions, social captions, blog posts. Each agent does one task;
   there is no free-form chat.
3. **Publishing** — Facebook Pages and Instagram first, Shopify later.

**Bring your own key (BYOK):** customers add their own API keys and pick their own providers. The text
provider and the image provider can be different. The platform never pays for or resells AI usage.

## Decisions

| Decision      | Choice                                                    | Reason                                                       |
|---------------|-----------------------------------------------------------|--------------------------------------------------------------|
| Shape         | Modular monolith in a monorepo: `web` app + `worker` app  | One deploy, clear internal boundaries, split later if needed |
| Language      | TypeScript everywhere                                     | One language; AI SDK and Shopify tooling are TS-first        |
| Web           | Next.js (App Router), Tailwind, shadcn/ui                 |                                                              |
| Database      | Postgres + Drizzle                                        | Relational, tenant-scoped data                               |
| Jobs          | pg-boss (Postgres-backed)                                 | Retries + scheduled jobs without running Redis               |
| Files         | Cloudflare R2 / S3 with signed URLs                       | Instagram needs a public image URL                           |
| Auth          | Better Auth                                               | Self-hosted, supports organizations/teams                    |
| Text AI       | Vercel AI SDK                                             | One interface across OpenAI, Anthropic, Google, Mistral, …   |
| Image AI      | Our own adapters per provider                             | Image generation/edit APIs differ too much to share one      |
| Key security  | Envelope encryption (AES-256-GCM, master key in KMS)      | We hold customers' paid API keys and OAuth tokens            |
| Billing       | Stripe subscriptions                                      | We charge for the platform, not tokens                       |
| Lint/format   | Biome                                                     | One fast tool for both                                       |
| Monorepo      | pnpm workspaces + Turborepo                               | Cached, per-package tasks                                    |
| Validation    | Zod                                                       | Same schemas on client, server, jobs                         |
| Forms         | React Hook Form + Zod resolver                            |                                                              |
| Client data   | TanStack Query                                            | Polling job status                                           |
| Icons         | lucide-react                                              |                                                              |
| Tests         | Vitest (unit/integration); Playwright later for E2E       |                                                              |
| CI            | GitHub Actions                                            |                                                              |

## Layout

```
apps/
  web/            Next.js: UI + API routes
  worker/         Background jobs: generation, publishing, scheduling
packages/
  config/         Shared tsconfig
  db/             Drizzle schema + migrations
  core/           Domain logic: workspaces, brands, assets, posts
  ai/             Provider adapters (text via AI SDK, images custom)
  agents/         Agent definitions (prompt, input/output schema, capability needed)
  integrations/   Meta, Shopify — all behind one publish interface
```

**Rule:** `apps/web` holds UI plus a thin API layer (route handlers / server actions) that only validates
input, checks auth, and calls `packages/core`. It never holds business logic or queries the database
directly. A separate `apps/api` (Hono) can be added later on top of the same packages if a public API or
mobile app needs it.

## Provider adapters

Each provider declares what it can do. The UI only offers features that the workspace's
connected providers support.

```ts
type Capability = "text" | "vision" | "image.generate" | "image.edit.mask";

interface ProviderAdapter {
  id: string;
  capabilities: Capability[];
  validateKey(key: string): Promise<boolean>;
  // text via AI SDK; generateImage / editImage implemented per provider
}
```

## Keeping agents on task

1. Each agent is a form, not a chat. The server builds the prompt; the user never writes it.
2. Each agent has a fixed system prompt and a structured output (JSON schema).
3. Optional off-topic check on the customer's cheapest model before the main call.
4. Writing agents get no tools or web access unless an agent needs one.

## Security rules

- Every query is scoped by `workspace_id`. Consider Postgres row-level security as a second check.
- Provider keys and OAuth tokens are encrypted at rest and decrypted **only in the worker, at call time**.
  They are never sent to the browser, never logged, and never put in job payloads (jobs carry a credential ID).
- Validate keys with a test call when saved; show only the last 4 characters afterwards.
- Verify webhook signatures (Stripe, Shopify HMAC).
- A human approves every post before it is published.
- Audit log: who generated, approved and published what, and when each key was used.

## Data model (outline)

```
Workspace ─┬─ Member (role: owner | admin | editor | reviewer)
           ├─ ProviderCredential (provider, encrypted_key, key_version, last4, capabilities)
           ├─ Brand (voice, colours, logo, do/don't rules)
           ├─ Asset (kind, storage_key, parent_asset_id for edit history)
           ├─ Generation (agent, provider, model, input, status, output_asset_id)
           ├─ SocialConnection (platform, account, encrypted_tokens, expires_at)
           └─ Post (assets, caption, targets[], status: draft → approved → scheduled → published | failed)
```

## External platform notes

- **Instagram/Facebook:** one Meta app for all customers; each customer connects through OAuth.
  Instagram must be a Business or Creator account linked to a Facebook Page. Publishing permissions need
  Meta App Review and business verification, which can take weeks — start once a demo works.
  There is a daily publishing cap per account.
- **Shopify:** one public app with OAuth; Admin GraphQL API for products and images.
- **Claude** does not generate images; it reads them (useful for writing copy from a product photo).
