# Roadmap

One feature per branch. Each branch is merged into `main` before the next one starts.
The feature being worked on right now, with its task list, is in `TODO.md`.

Status: ⬜ not started · 🟨 in progress · ✅ merged

| #  | Status | Branch                 | Feature                                                         | Done when…                                                        |
|----|--------|------------------------|-----------------------------------------------------------------|-------------------------------------------------------------------|
| 0  | ⬜     | `chore/foundation`     | Monorepo skeleton, tooling, local Postgres, agent guardrails    | `pnpm dev` runs an empty Next.js app and the database connects     |
| 1  | ⬜     | `feat/auth`            | Sign up, log in, sessions                                       | You can create an account and log in                              |
| 2  | ⬜     | `feat/workspaces`      | Workspaces, members, roles, invites                             | You can create a workspace and invite a teammate                  |
| 3  | ⬜     | `feat/provider-keys`   | Encrypted bring-your-own-key storage, validation, capabilities  | An OpenAI or Anthropic key is validated and stored encrypted      |
| 4  | ⬜     | `feat/worker-jobs`     | Background worker + job queue (pg-boss)                         | A test job runs in the worker and its status shows in the UI      |
| 5  | ⬜     | `feat/brand-kit`       | Brand voice, colours, logo, rules                               | You can save a brand profile                                      |
| 6  | ⬜     | `feat/text-agents`     | Product description, caption and blog agents                    | You can generate copy with your own key, using the brand voice    |
| 7  | ⬜     | `feat/asset-library`   | File storage (R2/S3), asset list, versions                      | Generated copy and images show up in a library                    |
| 8  | ⬜     | `feat/image-generate`  | Text → image through the provider adapters                      | You can generate an image with OpenAI or fal                      |
| 9  | ⬜     | `feat/image-bg-swap`   | Product background swap pipeline                                | A product photo comes back on a new background                    |
| 10 | ⬜     | `feat/meta-connect`    | Facebook/Instagram OAuth, encrypted tokens                      | You can connect a Page and Instagram account (start App Review)   |
| 11 | ⬜     | `feat/publishing`      | Posts: draft → approve → schedule → publish                     | A post goes live on Instagram from the app                        |
| 12 | ⬜     | `feat/billing`         | Stripe subscriptions + plan limits                              | Paid plans enforce their limits                                   |

**Later:** mask inpainting editor, Shopify, more agents, analytics, more social platforms.

**Outside the code:** start Meta developer account + business verification early; it can take weeks.
