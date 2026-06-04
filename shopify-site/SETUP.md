# ToolCrib Pro Shopify Site Setup

This folder contains the current Shopify theme for the ToolCrib Pro marketing
site. The homepage leads with the app, explains the shop-floor workflows in
detail, and routes customers toward hardware, digital packs, and rollout
services when those products are ready.

## Current Deliverables

- `layout/theme.liquid` uses the real ToolCrib Pro logo fallback from
  `assets/toolcrib-pro-logo-dark.svg`.
- `templates/index.json` contains the homepage section order and conversion
  copy.
- `sections/` contains the reusable homepage, feature, pricing, product,
  contact, and collection sections.
- `assets/marketing-*.png` contains 18 current app screenshots generated from
  seeded job-shop demo data.
- `assets/main.css` keeps the dark background, gold grid, horizontal rules, and
  app-aligned typography.

## Regenerate App Screenshots

From the app repository root:

```bash
npm run dev
node scripts/capture-marketing-screenshots.mjs
```

The script seeds demo data for tooling, jobs, CRM, accounting, tool presetting,
machine status, metrology, stock material, consumables, and dashboard widgets.
It writes screenshots to:

- `shopify-preview/assets/screens/marketing-*.png`
- `shopify-site/assets/marketing-*.png`

## Local Working Sample

Use the static preview when iterating before Shopify upload:

```text
shopify-preview/index.html
```

If a static server is running for the workspace, the current preview is:

```text
http://127.0.0.1:4177/shopify-preview/index.html
```

## Shopify Upload

The packaged upload artifact is:

```text
toolcrib-pro-shopify-theme.zip
```

Upload it in Shopify Admin:

1. Open **Online Store > Themes**.
2. Choose **Add theme > Upload zip file**.
3. Upload `toolcrib-pro-shopify-theme.zip`.
4. Preview before publishing.

You can also push with Shopify CLI:

```bash
cd shopify-site
shopify theme push --store your-store-name.myshopify.com --unpublished
```

## Shopify Pages

Create these pages in **Online Store > Pages** and assign the matching theme
template:

| Page title | URL handle | Template |
| --- | --- | --- |
| Features | `features` | `page.features` |
| Pricing | `pricing` | `page.pricing` |
| About | `about` | `page.about` |
| Contact | `contact` | `page.contact` |
| Downloads | `downloads` | `page.downloads` |

## Product Flow

The site should stay app-first while making the hardware path obvious:

- Core workspace: ToolCrib Pro plans and implementation options.
- Hardware: barcode scanners, label kits, printer supplies, crib stations.
- Digital: import templates, setup packs, maintenance schedules, calibration
  lists, and shop-floor file structures.
- Services: data cleanup, migration, labeling strategy, and rollout support.

## Content Notes

Avoid internal phrases like "buyer story" or "conversion angle"
in customer-facing copy. Use customer-centered outcomes instead: less searching,
fewer duplicate buys, cleaner job handoffs, better calibration readiness, and
faster access to setup files, drawings, models, G-code, and notes.
