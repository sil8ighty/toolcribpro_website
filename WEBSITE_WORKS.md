# ToolCrib Pro Website Works

Single source of truth for the Shopify website/theme work. Update this file at the end of every website session so multiple agents can stay aligned.

## Current Theme

- Working folder: `shopify-site`
- Latest packaged upload ZIP: `toolcrib-pro-shopify-theme.zip`
- Platform: Shopify theme export
- Storefront domain: `toolcribpro.com`
- Public storefront status seen on 2026-05-24: password/opening-soon mode
- Previous May export retained for backup: `theme_export__toolcribpro-com-toolcrib-pro-whisper__24MAY2026-0605pm`

## Primary Files

- Homepage template: `shopify-site/templates/index.json`
- Global theme layout: `shopify-site/layout/theme.liquid`
- Main stylesheet: `shopify-site/assets/main.css`
- Screenshot showcase section: `shopify-site/sections/screenshot-showcase.liquid`
- Feature explorer section: `shopify-site/sections/feature-deep-dive.liquid`
- Product ecosystem section: `shopify-site/sections/product-ecosystem.liquid`
- Pricing preview: `shopify-site/sections/pricing-preview.liquid`
- Setup guide: `shopify-site/SETUP.md`
- Upload zip: `toolcrib-pro-shopify-theme.zip`

## Product Positioning

ToolCrib Pro is machine shop tool management software for CNC shops. Core promise:

Know where every tool is before the spindle stops.

Important benefits currently used on site:

- Tool and holder check-in/check-out
- Printable tool tag tracking
- Gauge length and tool assembly records
- Regrind, consumable, insert, and pooled tooling tracking
- Per-tool material feeds and speeds repository
- Job file repository for G-code, setup sheets, inspection requirements, photos, tools, setup details, and notes
- Metrology and calibration tracking
- Machine maintenance records with services, receipts, documents, schedules, warnings, photos, and parameters
- Estimating, invoicing, and scheduling
- Customizable dashboard widgets
- Raw stock material inventory and location tracking
- Fixture and workholding tracking by machine/setup/location
- Inventory reporting
- Data Matrix scanning workflows
- 49 calculators and reference tools from the current calculator registry
- GD&T reference guide with symbols, datums, modifiers, inspection methods, and standards context
- Machinability database with ISO 513 groups, SAE/AISI/DIN/WNR references, hardness, SFM ranges, feed data, tooling/coolant guidance, and issue notes
- Offline-ready shop floor workflow

## Pricing

Current software pricing to keep consistent across site copy, Shopify products/variants, JSON-LD, and product descriptions:

- Starter: `$49/mo`
  - 2 users total
  - 1 office user + 1 shop floor user
- Growth: `$129/mo`
  - 2-5 users
  - Marked as the recommended/default tier
- Shop: `$249/mo`
  - Up to 15 users

Important: Shopify Admin product/variant/subscription setup still needs to match these tiers.

## Design Direction

Current direction as of 2026-06-03:

- Lead with the ToolCrib Pro app, then route naturally into hardware, digital packs, and rollout services.
- Keep the current dark background with gold grid and horizontal rule treatment.
- Use the actual ToolCrib Pro logo assets in Shopify theme branding.
- Use app-aligned Inter / JetBrains Mono typography from the current product.
- Avoid internal website-building language in customer-facing copy.
- Avoid visible internal planning terms like "buyer story" and "conversion angle"; use customer outcomes instead.
- Show concrete product value: tool tracking, card/list views, light/dark modes, CRM, accounting, tool presetting, tool tag tracking, auto-populated ID tags, job repository storage, drawings, setup sheets, programs, models, G-code, notes, calibration, maintenance, materials, and consumables.
- Explain savings potential as the cost of search time, missing job context, duplicate tooling, rush purchasing, calibration scramble, and preventable downtime.
- Use generated app screenshots from real seeded job-shop demo data rather than stale screenshots.

## SEO And Indexing

Implemented:

- `layout/theme.liquid` renders `snippets/toolcrib-seo.liquid`
- `snippets/toolcrib-seo.liquid` adds:
  - Robots meta
  - Default meta description fallback
  - Organization JSON-LD
  - WebSite JSON-LD with SearchAction
  - SoftwareApplication JSON-LD on homepage and software overview page
  - FAQPage JSON-LD on homepage and software overview page
- Search pages are marked `noindex,follow`
- General pages are marked `index,follow,max-image-preview:large`
- Canonical tag remains handled by the existing Shopify `meta-tags` snippet

SEO guidance referenced:

- Google SEO Starter Guide: `https://developers.google.com/search/docs/fundamentals/seo-starter-guide`
- Google Software App structured data: `https://developers.google.com/search/docs/appearance/structured-data/software-app`
- Google Product structured data: `https://developers.google.com/search/docs/appearance/structured-data/product`

Notes:

- Avoid keyword stuffing. The old global `meta keywords` tag was removed from the layout because modern search engines do not need it.
- Keep structured data aligned with visible page content.
- Keep titles/descriptions page-specific in Shopify Admin where possible.

## Known Gaps

- The downloads page links to STL assets that were not present in the uploaded theme export:
  - `CAT40-Tool-Tag-Holder.stl`
  - `HSK63A-Tool-Tag-Holder.stl`
  - `Universal-Tag-Holder-R8-BT30-BT40.stl`
  - `Drawer-Label-Clip-Set.stl`
- `templates/product.json` is a Shopify generated JSON template with an initial generated-file comment, so plain JSON parsers may complain even though this came from Shopify.
- Product variants/subscriptions in Shopify Admin still need to be updated to the new `$49 / $129 / $249` pricing.
- Theme should be previewed in Shopify before publishing.
- Current calculator registry count is 49 calculators/reference tools. Recount before changing this claim.
- Need final copy review for any exact claims, especially savings, free trial terms, and offline behavior.

## Validation Done

2026-06-03:

- Copied current Shopify theme source to `shopify-site`.
- Copied current upload artifact to `toolcrib-pro-shopify-theme.zip`.
- Verified `shopify-site/assets` contains 18 `marketing-*.png` screenshots.
- App-side screenshot capture script was run before copy and regenerated dashboard, tooling card/list, jobs card/list, presetting, CRM, accounting, invoices, machines, metrology, stock materials, and consumables screens.
- Confirmed the homepage JSON parsed in the app workspace before packaging.
- Confirmed no remaining customer-visible internal planning phrases in the app workspace theme/preview scan.
- Confirmed `npm.cmd run build` succeeds in the app workspace.

2026-05-24:

- Confirmed homepage `templates/index.json` parses as JSON.
- Scanned changed core theme files for old `$99` pricing.
- Scanned changed core theme files for old Fontshare dependency.
- Scanned changed core theme files for obvious mojibake artifacts.
- Packaged updated theme as `website/toolcrib-pro-redesign-24MAY2026.zip`.
- Shopify reported the first ZIP as missing `layout/theme.liquid` during upload, even though local inspection showed the entry existed. Repacked with explicit root-relative ZIP entries as `website/toolcrib-pro-redesign-shopify-root.zip`. Use this newer ZIP for upload.
- Repacked `website/toolcrib-pro-redesign-shopify-root.zip` after the feature audit pass and verified root ZIP entries for `layout/theme.liquid`, `sections/toolcrib-landing.liquid`, `templates/index.json`, `snippets/toolcrib-seo.liquid`, and `assets/toolcrib-brand.css`.
- Repacked `website/toolcrib-pro-redesign-shopify-root.zip` after the feature UX/palette reset and verified root ZIP entries for `layout/theme.liquid`, `sections/toolcrib-landing.liquid`, `templates/index.json`, `snippets/toolcrib-seo.liquid`, `assets/toolcrib-brand.css`, and `config/settings_data.json`.
- Repacked `website/toolcrib-pro-redesign-shopify-root.zip` after the matte steel-blue palette pass and verified the same root-level Shopify entries.
- Repacked `website/toolcrib-pro-redesign-shopify-root.zip` after the full landing rip-and-replace and verified root ZIP entries for `layout/theme.liquid`, `sections/toolcrib-landing.liquid`, `templates/index.json`, `snippets/toolcrib-seo.liquid`, `assets/toolcrib-brand.css`, and `config/settings_data.json`.
- Repacked `website/toolcrib-pro-redesign-shopify-root.zip` after the technical type pass and verified root ZIP entries for `layout/theme.liquid`, `sections/toolcrib-landing.liquid`, `templates/index.json`, `snippets/toolcrib-seo.liquid`, `assets/toolcrib-brand.css`, and `config/settings_data.json`.

## Session Log

### 2026-06-03 App-Aligned Website Push

- Added the current `shopify-site` theme source as the active website folder.
- Added `toolcrib-pro-shopify-theme.zip` as the current Shopify upload artifact.
- Updated the active design notes to match the new app-aligned direction:
  - Real ToolCrib Pro logo
  - Gold grid/dark precision background
  - App typography
  - Customer-centered outcomes
  - Detailed feature explanations
  - Hardware and digital product flow after the app
- Current screenshots are generated from seeded shop data and include dashboard, card/list views, light/dark mode, CRM, accounting, presetting, machines, metrology, materials, and consumables.

### 2026-05-24 Technical Type Pass

- User liked the new direction but wanted thinner, straighter, more uniform type because the current display font's "U" tapered at the bottom.
- Replaced the Sora/Inter landing font load with IBM Plex Mono and IBM Plex Sans in `layout/theme.liquid`.
- Updated global ToolCrib custom font tokens in `assets/toolcrib-brand.css`:
  - Display/data/UI labels use IBM Plex Mono.
  - Body copy uses IBM Plex Sans.
- Reduced the heaviest landing font weights across hero headings, buttons, proof pills, tabs, signal strip, workflow markers, pricing, and FAQ summaries.
- Slightly reduced large mono heading sizes and loosened line-height to prevent awkward wrapping.

### 2026-05-24 Full Landing Rip-And-Replace

- User feedback: site still felt washed out, stale, dimensionless, and not premium enough compared with high-end online shops.
- Reviewed Figma web design trends for inspiration:
  - 3D/immersive depth
  - Vibrant color palettes
  - Bold typography
  - Dark mode
  - Motion and animation through hover/state feedback
  - Stronger visual rhythm and section contrast
- Replaced `sections/toolcrib-landing.liquid` with a new `tcp2-*` landing structure:
  - High-impact hero with command-deck product surface and dashboard screenshot
  - Vibrant signal strip
  - Light/dark alternating section bands
  - Product calculator showcase
  - "Feature lab" tabbed explorer
  - Workflow handoff section
  - Pricing cards
  - FAQ and final CTA
- Added a new `tcp2-*` CSS system at the end of `assets/toolcrib-brand.css`.
- Added Google-hosted `Sora` and `Inter` font loading in `layout/theme.liquid`.
- Kept the app matte steel blue as the primary brand accent, then added controlled operational green, amber, and red for stronger hierarchy and clearer state changes.
- Kept visible FAQ content aligned with FAQPage structured data.

### 2026-05-24 Readability Correction Pass

- User feedback: light sections had white text on white backgrounds, and the hero headline under "Machine shop command center" wrapped too vertically.
- Replaced the long hero headline with a shorter, controlled headline: "Run the crib like a command center."
- Shortened the hero lede so it does not stack awkwardly beside the product image.
- Reduced hero headline maximum size and loosened line-height.
- Adjusted hero grid columns to give the copy area more usable width.
- Added explicit dark `!important` text colors for light section headings, workflow cards, FAQ headings, and FAQ/body copy so Shopify theme color rules do not override them.

### 2026-05-24 Matte Steel Blue Palette Pass

- User asked to keep the current direction but swap the brighter website blue for the app's matte steel-blue color.
- Matched the website accent family to app tokens from `src/styles/theme.css`:
  - Dark app steel: `#7a9cbd`
  - Deep steel: `#3d5a7a`
  - Steel dim/fill: `rgba(122,156,189,...)`
- Replaced the brighter website blues:
  - `#4da3ff` became `#7a9cbd`
  - `#82c4ff` became `#8faecc`
  - `#1f6feb` became `#3d5a7a`
  - `#1557c2` became `#2a4060`
- Updated `assets/toolcrib-brand.css` and Shopify `config/settings_data.json`.
- Cleaned mojibake from stylesheet comments while preserving CSS behavior.

### 2026-05-24 Feature UX And Palette Reset Pass

- User feedback: the full feature list felt uninviting to skim and the visible audit-style framing felt tacky.
- Removed the visible audit-style callout from `sections/toolcrib-landing.liquid`.
- Replaced the long full-feature list with a tabbed feature explorer:
  - Tooling
  - Consumables
  - Jobs
  - Machines
  - Business
  - Calculators
- Each tab now has a short positioning intro, scan-friendly chips, and three larger grouped cards instead of a wall of small items.
- The selector uses native radio inputs with labels rather than fake tab ARIA roles, keeping the interaction simple and accessible without extra JavaScript.
- Expanded consumables inside the tabbed structure so insert pools, cutting tool pools, EDM, grinding, fluids, raw materials, units, transactions, runout dates, spend, vendor history, and reorder context stay visible without overwhelming the page.
- Revisited the color palette after current software landing-page/design research.
- Moved active palette away from copper/orange to graphite + precision blue + operational green, later superseded by app matte steel blue:
  - `#080d14`, `#0b1118`, `#0f1620`, `#111923`, `#172232`, `#192433`
  - `#4da3ff`, `#82c4ff`, `#34d399`, `#e7b84c`
- Updated `assets/toolcrib-brand.css` and active Shopify `config/settings_data.json` color schemes so theme-native UI is less likely to leak the old orange accent.

### 2026-05-24 Feature Audit Pass

- User feedback: full feature section was still missing real app features and felt too broad.
- Audited current app sources before rewriting:
  - `src/constants/routes.ts` for major app modules.
  - `src/features/calculators/constants.ts` for the active calculator registry.
  - `src/features/consumables/config/poolTypeConfigs.ts` and consumable entity fields for pool types, units, analytics, transactions, and vendor history.
  - `src/features/jobfiles/types/index.ts` for job files, setup records, QC, SPC, time, cost, stock, finishing, outside ops, and package/export workflows.
  - `src/views/Reference/GDTView.tsx` for GD&T reference coverage.
  - `src/components/machinability/MachinabilityPage.tsx` for machinability/reference database coverage.
  - `src/types/entities.ts` for machine, maintenance, metrology, stock material, consumable, gauge length, and regrind fields.
- Rebuilt the full feature list in `sections/toolcrib-landing.liquid` as a deeper feature atlas:
  - Inventory and tool control
  - Tool assemblies, gauge length, and CAM data
  - Expanded consumable pools
  - Job file repository and shop memory
  - Machines, maintenance, metrology, and fixtures
  - Stock materials and purchasing
  - Business flow, scheduling, reports, and dashboard
  - Calculators, charts, references, and machining data
- Specifically added missing requested items:
  - Hardness data reference
  - GD&T reference
  - Chamfer interactive calculator
  - Bolt circle calculator
  - Gear calculator and gear ratio/speed
  - ISO 286 slip/transition/press fits
  - Thread milling and lathe threading
  - Reaming calculator/reference
  - Machinability database and material guidance
  - Detailed consumable pools functionality across inserts, cutters, drills, taps, reamers, boring bars, gear cutters, EDM, grinding, coolant, filters, tooling components, materials, analytics, transactions, and vendor pricing history
- Corrected visible and structured-data calculator count from `59` to the current registry count of `49`.
- Updated `assets/toolcrib-brand.css` for the more detailed feature atlas, wide cards, subgroups, and mobile behavior.
- Updated `snippets/toolcrib-seo.liquid` feature list and FAQPage structured data to match the audited feature list.
- Updated visible FAQ content so FAQPage JSON-LD stays aligned with page-visible calculator, consumable pool, and reference data answers.
- Repacked current upload artifact: `website/toolcrib-pro-redesign-shopify-root.zip`.

### 2026-05-24 Visual Refinement Pass

- User asked whether the overall look, feel, and colors were strong enough.
- Earlier direction kept a graphite/copper/steel system, later superseded by the precision-blue reset and then the app matte steel-blue pass:
  - Muted the action accent from brighter copper in that interim pass.
  - Added steel-blue and green as supporting system colors, not dominant brand washes.
  - Removed circular glow backgrounds from the landing section in favor of linear tonal depth.
  - Tightened cards, buttons, badges, dropdowns, and trust labels to mostly `6px-8px` radius.
  - Reduced heavy orange glow and replaced it with subtler shadows and inset highlights.
  - Changed primary CTA text from unconfirmed "Start free trial" to safer "View plans".
  - Replaced visible meta-marketing copy like "Built to convert cautious shop owners" with customer-facing copy.
- Updated `sections/toolcrib-landing.liquid` and `assets/toolcrib-brand.css`.
- Repacked current upload artifact: `website/toolcrib-pro-redesign-shopify-root.zip`.

### 2026-05-24 Refinement Pass

- User requested more premium feel and broader product storytelling:
  - Main milling speeds and feeds calculator preview
  - Job file repository
  - Machine maintenance tracking
  - Estimating and invoicing
  - Customizable dashboard
  - Tool tag tracking with gauge length, regrind, consumables, insert pools, vendor links, CAM/simulation data
  - Feeds and speeds playground and notes
  - Stock materials inventory
  - Scheduling
  - Metrology calibration tracking
  - Fixture and workholding tracking
- Replaced generic calculator screenshot use with a custom `Main Milling Speeds & Feeds` preview panel in `sections/toolcrib-landing.liquid`.
- Added "Big shop features" section for job files, maintenance, business flow, and dashboard.
- Added `Full feature list` section with feature/subfeature groups.
- Added hero button linking to `#full-feature-list`.
- Tuned landing color system toward premium graphite + copper + steel blue. This was later superseded by graphite + precision blue, then by the current app matte steel-blue palette.
- Updated structured data feature list and FAQ to reflect job files, maintenance, and main milling calculator content.
- Repacked current upload artifact: `website/toolcrib-pro-redesign-shopify-root.zip`.

### 2026-05-24 Earlier Refinement

- User feedback: redesigned landing page felt less polished than previous version and too broad.
- Refined `sections/toolcrib-landing.liquid` to make feature exploration more specific and clickable.
- Replaced generic feature cards with four buyer-problem paths:
  - Stop losing tools
  - Keep gages audit-ready
  - Calculate faster
  - Connect jobs to tools
- Added calculator example details for:
  - Speeds and feeds
  - Tap drill and thread data
  - Surface finish and inspection math
- Added a practical shop workflow walkthrough:
  - Receive and tag
  - Build the setup
  - Run with context
  - Inspect and close the loop
- Updated `assets/toolcrib-brand.css` with styles for feature paths, calculator examples, and walkthrough cards.
- Updated `snippets/toolcrib-seo.liquid` feature/FAQ structured data to reflect calculator examples.
- Repacked current upload artifact: `website/toolcrib-pro-redesign-shopify-root.zip`.

### 2026-05-24

- User uploaded Shopify theme export to `website`.
- Identified theme folder `theme_export__toolcribpro-com-toolcrib-pro-whisper__24MAY2026-0605pm`.
- Found existing custom assets:
  - `assets/ss-dashboard.png`
  - `assets/ss-calculator.png`
  - `assets/toolcrib-brand.css`
  - ToolCrib logo/icon assets
  - `assets/toolcrib-pro-feature-sheet.pdf`
- Replaced homepage inline custom-liquid JSON with reusable `sections/toolcrib-landing.liquid`.
- Replaced large standalone software overview page with `{% section 'toolcrib-landing' %}`.
- Updated visible pricing to `$49`, `$129`, `$249`.
- Reworked typography to system UI stack.
- Added SEO/structured data snippet and rendered it from `layout/theme.liquid`.
- Packaged theme ZIP for upload.

## Update Rules For Future Agents

- Update this file after every website session.
- Add new decisions under the relevant section, not only in Session Log.
- Keep pricing, claims, SEO assumptions, and known gaps current.
- If a new ZIP is created, update `Latest packaged upload ZIP`.
- If Shopify Admin settings are changed outside the repo, record them here.
