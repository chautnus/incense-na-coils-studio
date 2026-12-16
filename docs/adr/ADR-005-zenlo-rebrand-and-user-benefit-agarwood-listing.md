# ADR-005: Zenlo Rebrand & User-Benefit Agarwood Listing Architecture

- **Status:** Accepted
- **Date:** 2026-12-16
- **Feature:** F-005 (`f005-zenlo-rebrand-benefit-listing`)

## Context
Following F-004, the founder finalized the brand name as **Zenlo** and requested three conversion upgrades: (1) translate listing copy into user-benefit language ("what the user gets"), (2) add a dedicated introduction to natural agarwood's human benefits and value, and (3) elevate the ultra-slim, bamboo-coreless stick advantage.

## Decision
1. **Complete Rebrand to `Zenlo`:** Update all customer/internal HTML, 7 SVGs, rules, and marketing docs to `Zenlo` (`hello@zenlo.com`, `zenlo.com`, `zenlo_hub_edits_v1`).
2. **Benefit-First Listing Formula:** Format every listing bullet as **[Direct User Outcome] — [Craft Proof]** across `store/index.html` and `preview/index.html`.
3. **FTC/FDA-Safe Agarwood Education Block:** Add `#agarwood-benefits` in `store/index.html` covering rare botanical heritage (*Aquilaria crassna*, *Kōdō*, *Oud*) and 4 non-medical wellness benefits (calm mind, deep focus, mindful breathing, fresh urban air).
4. **Ultra-Slim Coreless Highlight:** Pair "no bamboo core" with "ultra-slim profile" to explain why the smoke stays delicate and free from burnt-wood harshness.

## Consequences
- **Positive:** Stronger emotional & rational conversion for North American buyers without regulatory risk; consistent `Zenlo` brand identity across all assets.
- **Negative:** Requires resetting/updating `localStorage` key to `zenlo_hub_edits_v1` in `preview/index.html`.
