# UI/UX and visual identity specification

[Product plan](product.md) · [Catalog workflows](catalog.md) · [Engineering standards](engineering.md) · [Agent handbook](../../AGENTS.md)

## Visual direction

**Editorial Studio × Precision Commerce** — combine Linear's clean structural restraint with Shopify's practical e-commerce workflows. Keep chrome deliberately neutral so customer product photos are always the visual focal point.

### Brand identity and logo
- **Mark:** Minimal geometric camera crop-frame paired with a subtle 4-point spark in brand indigo.
- **Wordmark:** Clean lowercase geometric sans `ad.agentic` with the dot in brand indigo.
- **Voice in UI:** Plain, calm, commercial English — no AI hype, no chatbot phrasing, explicit quotes before every paid action.

### Color system and theme modes
- **Default theme:** **Light Mode** (essential for accurate color, shadow and edge inspection on product photography), with an **optional Dark Mode** user preference toggle.
- **Image Studio canvas safeguard:** Always provide a neutral checkerboard / 50%-gray studio canvas toggle inside Image Studio so neither light nor dark chrome distorts perceived product colors.

| Token | Light mode | Dark mode | Usage |
| --- | --- | --- | --- |
| `--bg-app` | `#FAFAFA` | `#09090B` | Main application canvas |
| `--bg-surface` | `#FFFFFF` | `#111114` | Cards, panels, modals, inputs |
| `--bg-subtle` | `#F4F4F5` | `#18181B` | Sidebar hover, table headers, secondary fills |
| `--border-default` | `#E5E7EB` | `#27272A` | 1px hairline dividers and card borders |
| `--text-primary` | `#111827` | `#F4F4F5` | Headings, body copy, labels |
| `--text-muted` | `#6B7280` | `#A1A1AA` | Metadata, helper text, secondary timestamps |
| `--accent-primary` | `#4F46E5` | `#6366F1` | Primary CTAs, active nav indicator, brand dot |
| `--status-success` | `#10B981` | `#34D399` | Published, Synced, Approved |
| `--status-warning` | `#F59E0B` | `#FBBF24` | Pending Review, Draft, Store Changed |
| `--status-danger` | `#EF4444` | `#F87171` | Failed, Blocked, Hot Buyer Urgent |
| `--status-info` | `#0EA5E9` | `#38BDF8` | AI Processing, Syncing |

Always pair status colors with explicit text labels or icons for accessibility.

### Typography and RTL support
- **Marketing & display headings:** `Plus Jakarta Sans` (weights 600–700).
- **Application UI:** `Inter` (weights 400–600).
- **SKUs, credit quotes, prices, timestamps:** `JetBrains Mono` with `font-variant-numeric: tabular-nums`.
- **Urdu / Arabic / RTL support:** Apply `dir="auto"` to every copy input, caption editor, comment thread, and channel preview. Load `Noto Nastaliq Urdu` / `Noto Sans Arabic` as graceful fallback fonts so English, Urdu script, and Roman Urdu render cleanly without overflowing cards or previews.

## Layout architecture

### 1. Logged-out / public shell (Header only — no sidebar)
Used for Home (`/`), Pricing (`/pricing`), Login/Signup/Recovery (`/auth/*`), and Agency Magic Approval Links (`/approve/:token`).
- Clean sticky **top header bar** (`64px`): brand mark left; concise links (`Features`, `Pricing`) center/right; `Sign in` + primary `Start Free Trial` CTA on the right.
- No sidebar on any logged-out route.
- For **Agency Magic Approval Links**, render an ultra-minimal branded header (client workspace name/logo + expiry badge) with zero marketing links or app navigation.

### 2. Logged-in application shell (Collapsible sidebar + slim utility header)
- **Left Sidebar (`240px` desktop, collapsible to icon rail; slide-over drawer on mobile `<1024px`):**
  - **Top:** Workspace Switcher (shows active business + supports Agency multi-client switching when enabled).
  - **Primary nav:**
    - `Dashboard`
    - `Products`
    - **Create:** `Image Studio`, `Writing`, `Assets`
    - **Social:** `Social Posts`, `Inbox` *(hidden when tier lacks Inbox)*
  - **Bottom anchored:** Live **Credit Balance** pill *(Available · Reserved)* linking to Billing, `Brand Kit`, and `Settings` *(role-filtered; hide inaccessible admin controls)*.
- **Top Utility Bar (`56px`):** Page title / back-link breadcrumb left; quick command search, **Notification Bell** (with unread badge & popover feed), theme toggle, and user avatar menu right.

## Core screen patterns

1. **Dashboard**
   - Action-first layout — no vanity charts.
   - Top row of compact clickable KPI pills: *Available & Reserved Credits*, *Pending Reviews*, *Catalog Health Issues*, and *Confirmed Publications (current period)*.
   - Primary split: **Needs Attention** (pending approvals, Hot Buyer handoffs, failed publishes/syncs, store conflicts) alongside **Resume Recent Drafts**.
   - Empty new workspace state shows three clear cards: *Add Product*, *Upload Photo to Image Studio*, and *Start Writing*.
2. **Products & Catalog Health Audit**
   - Follows [catalog wireframes](catalog.md#products-is-the-starting-point): 3–4 column visual card grid by default with a compact **Table** toggle for SKU/variant/sync inspection.
   - Collapsible **Catalog Health Audit** strip above the grid displaying zero-credit issue counts as one-click filter chips (*Missing Alt Text*, *Thin Descriptions*, *Low-Res / Missing Images*, *Background Inconsistency*), leading directly into individual fixes or quoted bulk batches.
   - Preserves filters, search, and selection across view toggles and when returning from the Product Editor.
3. **Product Editor**
   - Three tabs: `Details & Images`, `Content`, `History` (2-step undo + audit timestamps).
   - Inline `Edit with AI` beside selected image and `Generate / Rewrite` beside text fields; read-only badge on Price, Stock, SKU, and URL.
   - Distinct, confirmation-gated **Store Visibility** control separated from content saving.
   - Conflict banner shows side-by-side *Store Version* vs. *My Draft* with `Use mine` / `Keep store version`.
4. **Image Studio**
   - Split-pane workspace:
     - **Left/Center Canvas:** Neutral studio-gray / checkerboard toggle, interactive **Before/After drag slider**, full-resolution edge/label zoom inspection, and toggleable **`1:1` (Store), `4:5` (IG Feed), `9:16` (Story/WhatsApp)** crop-safe frame guides.
     - **Right Rail:** Structured task form (Saved Style picker, prompt & optional reference image upload, Multi-Format Export checkboxes distinguishing 0-credit crop/pad vs. 4-credit AI outpaint, payer/BYOK selector, upfront exact credit quote pill, and single primary **Generate** CTA).
   - Uncertain mask/edge flag surfaces inline with a clear **1 Free Retry** button when entitled.
5. **Social Composer (Single, Multi-Slide Carousel & Campaign Launch Packs)**
   - Side-by-side **Editor (left)** + **Live Channel Preview (right)** switching cleanly between Instagram Feed, Facebook Page, and WhatsApp share card.
   - **Multi-Slide Carousel Builder:** Draggable horizontal slide filmstrip at the bottom with smart defaults (*Hero → Detail → Specs/Care → CTA*) plus add/reorder/remove controls and per-channel slide-count validation.
   - **Campaign Launch Packs:** Opens a single brief form (*Product + Goal: New Arrival / Flash Sale / Seasonal / Restock + Offer details*) with one upfront quote, producing 3 linked draft tabs (`1. Teaser`, `2. Launch Day`, `3. Last Chance`) where each post can be edited, approved, or discarded independently.
6. **Comment Inbox (Pro)**
   - 3-column triage workspace: Intent filter rail (*Hot Buyers*, *Product Questions*, *Complaints*, *Praise*, *All*) → prioritized comment queue → detail drawer showing linked product card, cited verified facts, proposed reply draft, handoff reason, and Approve / Send / Pause Automation controls.
7. **Agency Magic Approval Link Screen**
   - Distraction-free centered card on the logged-out shell showing client brand header, exact media/carousel preview, caption (`dir="auto"`), destination channel badge, expiry notice, reviewer name/email confirmation input, and two primary actions: **Approve** and **Request Changes** (with required feedback note).

## Component system and responsiveness

- Built on **Tailwind CSS + shadcn/ui** primitives (Radix accessibility baked in: keyboard navigation, focus rings, ARIA labels, Escape-to-close drawers/modals).
- **Shared AI Quote Bar:** Reusable footer bar used across Image Studio, Writing, Bulk Edit, and Campaign Packs showing *Provider/Auto route*, *Payer (Platform Credits vs. BYOK)*, *Exact Credit Quote*, and *Generate* button.
- **Mobile (`<768px`):** Sidebar collapses into a top-left drawer; split panes stack vertically (preview collapsible at top, controls below); catalog bulk selection uses a sticky bottom action bar; all approval and Magic Link screens are thumb-friendly for on-the-go merchant review.
