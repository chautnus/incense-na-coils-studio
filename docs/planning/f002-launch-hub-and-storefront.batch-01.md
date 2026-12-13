# Batch 01 — Internal Launch Hub (Tabs, Launch Plan, Marketing, 3 Etsy Listings, Inline Edit)

- **Feature:** F-002 (`f002-launch-hub-and-storefront`)
- **Tasks:** `T-0009` .. `T-0013`

## Deliverables
1. `preview/index.html` — Refactored into 5 stage tabs (`1. Ý tưởng & Nghiên cứu`, `2. Kế hoạch Tung hàng`, `3. Marketing`, `4. Etsy Listings (3 SKU)`, `5. Bao bì & SVG Studio`) with inline editing (`localStorage` + Export JSON + Reset) and 3 complete Etsy listings.

## Verification
- `node scripts/verify-assets.js` passes 100% (`id="brandInput"`, `.export-btn`, SVG checks).
- Inline JS syntax check passes cleanly.
