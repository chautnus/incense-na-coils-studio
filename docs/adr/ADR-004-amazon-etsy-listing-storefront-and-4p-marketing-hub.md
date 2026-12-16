# ADR-004: Amazon/Etsy Hybrid Listing Storefront & 4P/Collateral/Social Internal Hub

- **Status:** Accepted
- **Date:** 2026-12-16
- **Feature:** F-004 (`f004-listing-marketing-social`)
- **Supersedes:** Restraint in `ADR-003` prohibiting ash-containment & travel-pack mentions in Tier 1–3.

## Context
Customer research across 295 Etsy listings and 808 unique reviews showed two decisive purchase drivers alongside pure Vietnamese agarwood scent: low-smoke comfort for small apartments (only 16.2% of competitors highlight it) and full-length ash containment (6/35 negative reviews cite short/light holders dropping ash). The founder locked 4 primary customer messages: (1) Natural Agarwood, No Synthetic Chemicals, (2) Low-Smoke, (3) Mess-Free Contained Ash, (4) Compact Travel Pack.

## Decision
1. **FTC/Amazon-Safe 4-Pillar Copy Standard:** Present all 4 core messages in the Hero, Listing Title, and 5 Bullet Points using legally compliant phrasing (`Natural Agarwood • No Synthetic Chemicals`, `Low-Smoke`, `Mess-Free Contained Ash`, `Compact Travel Pack`) instead of absolute claims (`chemical-free`, `ash-free`, `zero smoke`).
2. **Amazon + Etsy Hybrid Listing Architecture (`store/index.html`):** Structure the customer storefront with JSON-LD `Product` & `FAQPage` SEO schema, 2-column Gallery + Buy Box with 4 SKU variants (including Ø60mm Round Travel Pack Coils and 150×45mm Lay-Flat Stick Kit), Scent Intensity & Room Size matrix, exact millimeter/gram dimensions, A+ Brand Story, Comparison Table, and Q&A.
3. **Two-Line Packaging System + Print Collateral (`designs/svg/` & `preview/index.html`):**
   - Ø60mm Round Travel Pack (`lid-concept-01..03.svg`, `base-label-na-compliance.svg`) = Pure Agarwood Coils (24 Coils).
   - 150×45mm Small Rectangular Box (`rect-box-label-150x45.svg`) = 13cm Coreless Sticks + Lay-Flat Wooden Burner.
   - Insert Collateral (`card-usage-guide-140x85.svg`, `card-welcome-sample-140x85.svg`) = Usage instructions + Welcome & Free Sample SKU Tracker.
4. **Internal Hub Separation (`preview/index.html`):** Add 4P Campaign, 4 Collateral Previews/Exports, 4-SKU Amazon/Etsy Listings, and Tab 7 Social Media Strategy exclusively on `/preview/index.html`.

## Consequences
- **Positive:** Customer storefront directly converts like a top-performing Amazon/Etsy listing while eliminating 1★–4★ expectation gaps; internal hub centralizes 4P, print SVGs, and social execution.
- **Negative:** More sections in `preview/index.html` and `store/index.html`, requiring extended static verification in `scripts/verify-assets.js`.
