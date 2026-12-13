# ADR-003: Benefit-First 5-Tier Messaging Hierarchy for North America

- **Status:** Accepted
- **Date:** 2026-12-13
- **Feature:** F-003 (`f003-customer-messaging-hierarchy`)

## Context
In the initial `store/index.html` implementation, secondary mechanical differentiators (`Lay-Flat`, `Zero Ash Mess`) occupied the Hero headline and primary section. Based on North American consumer psychology (`docs/north-america-messaging-evaluation.md` and Reddit insights), buyers purchase incense for **atmosphere, authentic oud aroma, and a clean sensory pause**—not for an ash tray mechanism. Mechanical convenience removes purchase friction *after* desire is established.

## Decision
Enforce a strict **5-Tier Benefit-First Hierarchy** across `store/index.html` and `preview/index.html` (Marketing & Listings tabs):
1. **Tier 1 — Core Sensory & Emotional Benefit (Hero):** Authentic Vietnamese Agarwood aroma + 15–20 min quiet ritual (*"Breathe Real Vietnamese Agarwood. Fifteen Quiet Minutes, Zero Synthetic Smoke."*).
2. **Tier 2 — Purity, Scent Notes & Origin Proof:** 100% cultivated *Aquilaria crassna* + natural Makko binder; no bamboo core, no synthetic dips; explicit scent notes (*Warm Resinous Wood • Dry Cedar • Subtle Honeyed Oud*).
3. **Tier 3 — Modern Living Context (Low-Smoke Ritual):** Designed for apartments, home offices, reading, and evening wind-down without triggering headaches or heavy lingering smoke.
4. **Tier 4 — Supporting Design Feature (Lay-Flat + Fireproof Mat):** Presented as thoughtful craftsmanship that eliminates ash mess and upright-holder frustration—supporting the core ritual rather than leading it.
5. **Tier 5 — Offer, Pricing & FAQ:** Transparent kit breakdown (`20 sticks • 13cm`), CAD pricing, and reassurance.

## Consequences
- **Positive:** Protects premium $45 CAD positioning; appeals to Le Labo / Shoyeido / Aesop aesthetic buyers rather than utility-gadget shoppers.
- **Negative:** Requires updating existing `localStorage` defaults in `preview/index.html` (users with cached edits may click `Reset` to view updated defaults).
