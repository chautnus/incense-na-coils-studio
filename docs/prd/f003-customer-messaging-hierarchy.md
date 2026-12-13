# PRD: F-003 — Customer Messaging Hierarchy Re-Architecture

## 1. Overview
- **Problem:** Thông điệp hướng khách hàng hiện tại đang đảo ngược giá trị: đưa tính năng cơ học (`Lay-Flat`, `Zero Ash Mess`) lên làm thông điệp chính thay vì lợi ích cốt lõi (hương trầm thật, cảm giác thư thái, không gian sạch không đau đầu).
- **Success Metrics:**
  - `store/index.html` đi đúng thứ tự 5 tầng: (1) Core Sensory & Calm Ritual → (2) Pure Vietnamese Agarwood & Scent Notes → (3) Low-Smoke Modern Living Moments → (4) Lay-Flat & Fireproof Mat (Supporting Craft) → (5) Kits & FAQ.
  - Tab Marketing & 3 Etsy Listings trong `preview/index.html` đồng bộ 100% với thứ tự thông điệp mới (giữ nguyên Title ≤140 ký tự, 13 Tags ≤20 ký tự).

## 2. User Stories
- **US-009:** As a North American buyer visiting `store/index.html`, I want to immediately understand the authentic Vietnamese agarwood scent profile and the 15-minute calm ritual so I feel emotionally drawn to the product before reading mechanical details.
- **US-010:** As a buyer skeptical of synthetic dipped incense, I want clear proof of 100% cultivated *Aquilaria crassna* purity and bamboo-free low smoke right after the hero so the $45 CAD price feels justified.
- **US-011:** As the founder, I want the Brand Pillars, Customer Letters, and 3 Etsy Listings in `preview/index.html` aligned with this benefit-first hierarchy so messaging is consistent across storefront and Etsy.

## 3. Out of Scope
- Pricing changes, backend integration, or altering `designs/svg/*.svg` and `scripts/verify-assets.js`.
