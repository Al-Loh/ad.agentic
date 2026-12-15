# Staging and release checklist

[Local setup](setup.md) · [External services](services.md) · [Deployment design](../specs/deployment.md) · [Launch criteria](../../ROADMAP.md#launch-checklist)

Use this when the foundation runs locally. **Staging** is a private rehearsal with test accounts. **Production** serves real businesses. Keep credentials, databases, storage, billing modes and callback URLs separate.

## 1. Make a hosting decision

- [ ] Compare one self-managed VPS with off-host database backups against a VPS plus managed PostgreSQL. Test application latency, memory, disk, queue backlog and restore time under an image batch. Keep the app and database close together.
- [ ] Price the same items for both options. Include database storage, private files, backups, DNS, email, key management, monitoring, staging and expected overages. Check the cost of operating both environments. Record the quote date, region and currency.
- [ ] Select a domain and a separate staging hostname. Confirm DNS control and recovery access. Set budget alerts. Keep a tested rollback release.

| Component | What to configure | Proof |
| --- | --- | --- |
| VPS | Supported Linux, system updates, key-based admin access, restricted firewall and Docker Compose | Only expected HTTPS/HTTP endpoints are public. Admin access is restricted |
| PostgreSQL | Separate migration and runtime roles, private access, verified TLS for remote database, pg-boss schema, backups and recovery | App role cannot bypass tenant policies. Restore works on a clean instance |
| Private storage | [R2 or compatible storage](https://developers.cloudflare.com/r2/get-started/s3/), isolated private quarantine and approved objects, scoped credentials and temporary grants | Anonymous access denied. A reused upload cannot replace an approved asset |
| Keys | Separate managed keys per environment, API encryption grant, worker-only decryption and tested recovery | API cannot decrypt a stored customer credential. Rotation preserves usable records |
| Email | Verify a sender domain using [Resend DNS records](https://resend.com/docs/dashboard/domains/introduction) or equivalent. Limit staging to test recipients | Verification, invitation, reset and failure alerts reach controlled inboxes |
| Monitoring | Independent uptime checks, queue age, failed payment events, provider spend, disk and backup age | Test alerts reach a named operator without sensitive payloads |

## 2. Deploy to staging

1. Run all checks from [local setup](setup.md#5-verify-a-working-local-installation) in CI. Build the static frontend and separate API and worker images from the same commit. Tag them with that revision. Keep registry access private.
2. Point the staging hostname at the VPS. Configure [Caddy HTTPS](https://caddyserver.com/docs/quick-starts/https). Forward the full API path to Fastify first. Serve prerendered public files and the dashboard shell as specified in [Deployment](../specs/deployment.md#what-runs-where). Keep staging access limited and allow only required callback routes.
3. Load secrets at runtime. Set the exact trusted origin for Better Auth, secure cookies and OAuth callback URLs. Confirm local mocks remain on until a specific sandbox is approved.
4. Check the backup, review migrations and run them once with the migration role. Drain old workers. Start the new release and check readiness before enabling dispatch. Keep production migrations compatible with the previous release.
5. Smoke-test the public pricing HTML, a private deep link, a missing API route, login, logout, a quarantined upload, the mock edit and cross-workspace denial. Ensure notifications reach test inboxes only.
6. Record deployment revision, release operator, migration version, test outcome, enabled services and rollback target. Repeat with individual approved sandbox adapters.

## 3. Practice the failure cases

- [ ] **Application rollback** — redeploy the previous compatible artifacts. Confirm old and new clients can read the API during rollout.
- [ ] **Server loss** — restore database, approved media and keys to clean infrastructure. Keep dispatch paused. Measure the proposed 15-minute maximum data loss and four-hour recovery target. Record actual results.
- [ ] **Ambiguous external action** — use a simulated timeout. Reconcile provider records before resuming. A post, charge or refund must never be blindly repeated.
- [ ] **Incident controls** — demonstrate independent pause controls for AI spend, store writes, publishing and replies. Rotate a test credential, notify the operator and reapply pending deletions after restoration.
- [ ] **Customer support** — follow a redacted operation ID through the job and ledger. Reconcile a stuck hold and perform a documented compensating adjustment with approved access.

## 4. Before the first paying customer

- [ ] Close [release blockers](../../ROADMAP.md#launch-checklist) for the features being released. Keep unfinished integrations behind server-enforced flags.
- [ ] Verify pricing, cancellation, pack expiry, refund handling, processor agreements, local tax treatment, consent, data export and deletion. Show only available plans and supported markets.
- [ ] Use production-only secrets and approved destinations. Run the release steps again against production with deliberate operator authorization. Keep unrelated live features off.
- [ ] Invite the first pilot merchants in small groups. Monitor real spend, failed jobs, authorization errors and support requests. Pause expansion on a serious safety issue or unexplained charge.
