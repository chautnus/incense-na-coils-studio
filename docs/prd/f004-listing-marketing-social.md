# PRD: F-004 — Listing Storefront, 4P Marketing, Packaging Assets & Social Strategy

## 1. Overview
- **Problem:** Storefront khách hàng chưa chuẩn cấu trúc Listing Amazon & Etsy + SEO; chiến dịch marketing chưa tách 4P; thiếu nhãn SVG cho hộp chữ nhật nhỏ 150×45mm, thẻ hướng dẫn sử dụng, thư chào đón/Sample SKU Tracker, và chiến lược Social Media trên hub nội bộ.
- **Success Metrics:**
  - `store/index.html` đạt chuẩn Amazon + Etsy Hybrid Listing với JSON-LD `Product` + `FAQPage`, Interactive Gallery, SKU Selector, 5 Bullet Points cho 4 thông điệp chính, bảng Scent Intensity & Room Size, kích thước/trọng lượng thật, A+ Story, và FAQ.
  - `preview/index.html` có đầy đủ: Chiến dịch 4P, 4 tài liệu Marketing (xem trước + export SVG/in), Amazon & Etsy 4-SKU Listings, và Tab 7 Chiến lược Social Media.
  - `scripts/verify-assets.js` pass 100%.

## 2. User Stories
- **US-012:** As a North American buyer on `store/index.html`, I want an Amazon/Etsy-style product listing with clear 4-pillar bullets, scent intensity/room size guide, real dimensions, and full-length ash containment proof so I can buy confidently without fearing harsh smoke or ash mess.
- **US-013:** As the founder, I want a structured 4P + Packaging & Proof marketing campaign tied to our 808-review Etsy research inside `preview/index.html`.
- **US-014:** As the founder, I want print-ready SVG assets for the Ø60mm Round Travel Pack (Coils), 150×45mm Small Rectangular Box (Coreless Sticks), Usage Guide Insert Card, and Welcome + Sample SKU Tracker Card.
- **US-015:** As the founder, I want a concrete Social Media strategy (content pillars, weekly cadence, 3s hook scripts, conversion funnel) in `preview/index.html`.
- **US-016:** As the founder, I want customer-facing pages cleanly separated from internal strategy/collateral while preserving all existing asset verification contracts.

## 3. Out of Scope
- Payment gateway backend, Shopify/Etsy API live sync, or multi-page checkout server.
