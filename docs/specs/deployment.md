# VPS deployment guide

[Engineering](engineering.md) · [Release checks](../../ROADMAP.md)

Decided for the initial release — Node.js LTS, pnpm, a standalone Fastify API, self-hosted Better Auth and a monthly VPS for the application. Host, region and PostgreSQL placement remain open. One React + Vite build covers public pages and the dashboard.

## What runs where

| Location | Responsibility |
| --- | --- |
| Developer machine | Local Compose database, disposable test data and local email capture |
| CI and private registry | Run checks, build the frontend artifact and separate API and worker images and keep previous release tags |
| Linux VPS | Docker Compose runs Caddy, Fastify and the worker. Caddy serves the static frontend release. Persist Caddy state. Keep application containers replaceable |
| PostgreSQL | Better Auth records, workspace data, credit ledger, approvals, job queue and file references |
| Private object storage | Original photos, approved derivatives, reusable assets and thumbnails |
| External services | DNS, transactional email, independent uptime checks, key management and backups |

A browser connects to Caddy over HTTPS. Route /api and /api/* to Fastify with the path intact, including Better Auth. Keep this ahead of UI routing so API errors never return the frontend HTML. Use the same public origin for cookies. Serve prerendered public HTML and static assets directly. Use a separate app shell for known client routes, including product deep links. Return 404 for unknown public URLs and missing assets. Fastify authorizes a short-lived upload to private quarantine storage. A worker validates the upload, processes the job and saves results. The browser polls Fastify. The worker needs outbound network access and no public listener. AI inference runs at the selected providers. No GPU VPS is planned.

## Two starting configurations

- **Private prototype** — one VPS can also run PostgreSQL on a dedicated persistent volume. Budget RAM for the database, stop noisy image jobs from starving it, patch PostgreSQL and operate off-host base backups plus continuous WAL archiving. Test recovery on a clean machine. A volume alone cannot recover a lost server.
- **Paying pilot** — prefer managed PostgreSQL in the same region over a private network with verified TLS. Check supported extensions, queue permissions, direct connections, pool limits, recovery window and restore cost before purchase. Start with small connection pools across both processes. A single database node and a single app VPS each leave a potential outage. A second unmanaged database VPS separates load but leaves database maintenance with the founder.

Start load testing at 2 vCPU and 4 GiB RAM with external PostgreSQL and one image-processing job at a time. Build in CI. Cap worker memory and concurrency. Test login, catalog browsing and uploads while a batch runs. Watch web latency, peak memory, disk, database connections and oldest waiting job. Increase memory or move the worker to another VPS if it slows web requests. Test candidate regions from actual customer networks in Pakistan and other intended markets. Keep app and database close together.

For a price benchmark only, [DigitalOcean VPS](https://www.digitalocean.com/pricing/droplets) at $24 plus [Spaces](https://www.digitalocean.com/products/spaces) at $5 is $29 per month. [Single-node PostgreSQL](https://docs.digitalocean.com/products/databases/postgresql/details/pricing/) starts around $15 more. These are base costs in USD excluding tax, domain, backup copies, email, key management, staging, monitoring, AI and overages. The provider recommends its smallest database for development/testing. Check actual capacity and availability needs before production.

## First deployment checklist

See the [staging and release checklist](../ops/release.md) for setup order, ownership and recovery tests.

1. Protect registrar, hosting, email and registry accounts with MFA. Save recovery codes offline. Create a supported Linux host, enable security updates and set a maintenance window. Test SSH keys and console recovery before disabling password login. Restrict admin access to a VPN or trusted IPs. Expose only HTTP and HTTPS to the public. Verify published Docker ports from another network.
2. Provision private storage, database roles, backups and a transactional email sender. Configure sender DNS and test delivery. Separate staging from production credentials, data, buckets and callbacks. Use separate app and migration roles. Provide the API service encryption access and only the worker decryption access for customer credentials. Separate containers on one VPS share host compromise risk.
3. Set the app domain's DNS to the VPS. Configure [Caddy HTTPS](https://caddyserver.com/docs/quick-starts/https), trusted proxy headers, exact Better Auth origin, callback URLs and secure cookies. Mount secrets at runtime outside images and source control. Keep the authentication secret stable across deploys, encrypted in independent recovery storage and separate from provider encryption keys.
4. Pin Node LTS and pnpm versions. CI installs with the frozen lockfile, tests, builds and publishes immutable images. On the VPS deploy matching frontend assets and pull a specific release, check backups and run reviewed backward-compatible migrations once. Start services with [Docker Compose](https://docs.docker.com/compose/how-tos/production/), restart policies, health checks and log rotation. Drain old workers before replacing them. Allow for brief downtime on one host.
5. Smoke-test signup, verification, recovery, logout, a private upload and a simulated generation. Confirm worker restart does not duplicate a debit. Monitor externally. On failure revert to compatible prior images. Avoid destructive schema rollback.
6. Rehearse loss of the VPS. Rebuild from release manifests, recover secrets and reconnect or restore PostgreSQL. Verify separately backed-up objects and encryption keys. Keep dispatch paused while reconciling payment and publication state. Test against the engineering recovery targets. Alert on missed backups, job backlog, disk pressure and elevated login errors. Rehearse again after major changes.

## Authentication ownership

Follow [Better Auth setup](https://better-auth.com/docs/installation) and [schema generation](https://better-auth.com/docs/concepts/cli). Generate the Drizzle schema, review migrations and apply through the normal migration pipeline. Better Auth handles identity and sessions. Core verifies current workspace membership, role, plan and spending limits on each protected action. Global login sessions can span workspaces. Membership removal must immediately block that workspace. Maintain rate limits, email verification, secure recovery, MFA, patching and tested secret rotation. Never store customer provider keys as login credentials.

## Monthly budget for 100 paying workspaces

Planning estimates in USD, using the [proposed tiers](product.md#packaging-experiment). Assume 50 Starter, 20 Growth, 25 Team and 5 Pro as an illustrative mix. That gives $2,750 gross subscription revenue, up to 270 seats and 75,500 available platform credits. Neither simultaneous usage nor user count alone establishes server capacity.

- Pilot infrastructure totals roughly $64–104 per month. Use the $44 managed database example above, $0–20 for [transactional email](https://resend.com/pricing) and a provisional $20–40 combined allowance for domain renewal, independent backups, key management, monitoring and temporary staging. Substitute actual quotes before launch. A $48 application host adds $24 over the example. Budget separately for database upgrades or continuous staging.
- AI sensitivity model — at 50% platform credit consumption, 37,750 credits cost $188.75, $377.50 or $755.00 at hypothetical blended costs of $0.005, $0.01 or $0.02 per credit. At full use these figures double. Include input images, output resolution, text, moderation, failed attempts and retries when measuring the actual rate. BYOK inference is paid externally. Budget platform-side BYOK processing separately if material.
- For a domestic-only example at one card charge per workspace, [Safepay standard pricing](https://getsafepay.pk/pricing) gives a USD-equivalent percentage fee of $79.75 plus PKR 3,000. Confirm actual recurring terms, taxes and settlement currency. Model international gateway (e.g. Stripe / Merchant of Record) and Shopify fees separately. Exclude trial costs and pack revenue from the subscription example. At target cost add ~$0.40–$0.50 per fully used 50-credit trial.
- Central example at half usage and one US cent per credit totals $521.25–561.25 plus PKR 3,000 monthly. At full use and two cents per credit the range becomes $1,653.75–1,693.75 plus PKR 3,000. These are scenarios, not spending guarantees. Exclude wages, support labor, refunds, tax, FX spread and overages.
- Storage check — 100 shops retaining 100 new 2 MB files each month add about 20 GB monthly, or 240 GB in a year before existing catalogs, thumbnails and backups. Measure actual import size, stored bytes and downloads. Alert before crossing included capacity.
