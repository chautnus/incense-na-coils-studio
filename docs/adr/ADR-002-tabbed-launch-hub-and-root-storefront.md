# ADR-002: Tabbed Internal Launch Hub & Root Customer Test Storefront

- **Status:** Accepted
- **Date:** 2026-12-13
- **Feature:** F-002 (`f002-launch-hub-and-storefront`)

## Context
The repository currently serves `index.html` as a redirect to `preview/index.html`, which holds all internal design, Reddit/Etsy research, and product positioning in one long vertical page. The user needs:
1. An organized internal launch hub divided into workflow tabs with inline editing & persistence.
2. Three complete Etsy Canada listings, separated Marketing subsections (Brand Identity & Customer Insert/Outreach Letters), and a structured Launch Plan table.
3. A dedicated customer-facing storefront to share with test buyers.

## Decision
1. **Route Separation (Two Distinct Links):**
   - `preview/index.html` (`/preview/index.html`) remains the **Internal Launch Hub** (with a quick-open link to `/store/index.html`).
   - `store/index.html` (`/store/index.html`) becomes the standalone **ZenCue Customer Test Storefront** (clean shareable URL for test buyers, with no links to `/preview/`).
   - `index.html` remains untouched (redirecting root `/` to `./preview/index.html`).
2. **Zero-Build Vanilla Architecture:**
   - Keep pure HTML/CSS/JS with no bundler/framework dependencies.
   - Use hash-synced tab navigation (`#tab-idea`, `#tab-launch`, `#tab-marketing`, `#tab-listings`, `#tab-studio`) inside `preview/index.html`.
   - Use `data-editable-key` + `contenteditable="true"` backed by `localStorage` (`zencue_hub_edits_v1`), plus `Export JSON` and `Reset Defaults` controls.
3. **Preserve Existing Contracts:**
   - Keep `id="brandInput"`, `.export-btn`, `.kw-chip` copy behavior, and all 4 SVG preview stages intact inside the `Bao bì & SVG Studio` tab.

## Consequences
- **Positive:** Instant deployment on Vercel with zero build step; clean root URL for customers; non-destructive inline editing for the founder.
- **Negative:** Edits saved in `localStorage` are browser-local unless exported via JSON and synced back to source.
