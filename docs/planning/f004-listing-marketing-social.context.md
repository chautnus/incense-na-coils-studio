# Context: F-004 — Listing Storefront, 4P Marketing, Packaging Assets & Social Strategy

## Elicitation
- **Problem:** Website khách hàng (`store/index.html`) đang ở dạng landing page chung, chưa theo cấu trúc Listing chuẩn Amazon & Etsy (SEO + Gallery + Buy Box + 5 Bullets + A+ Specs/Comparison/FAQ). Ngoài ra, dự án cần đồng bộ 4 thông điệp mới của Founder, tách chiến dịch Marketing theo 4P, hoàn thiện 4 tài liệu in ấn/SVG (nhãn hộp tròn Travel Pack Ø60mm, nhãn hộp chữ nhật nhỏ 150×45mm, thẻ hướng dẫn sử dụng, thư chào đón kèm Sample SKU Tracker) và chiến lược Social Media trên hub nội bộ (`preview/index.html`).
- **4 Core Messages (FTC/Amazon-Safe):**
  1. Natural Agarwood • No Synthetic Chemicals
  2. Low-Smoke (Bamboo-Free / Coreless)
  3. Mess-Free Contained Ash (Lay-Flat Wooden Box + Porous Carbon-Felt Mat)
  4. Compact Travel Pack (Ø60mm Round Tin for Coils & 150×45mm Box for 13cm Sticks)
- **Research Grounding:** 295 SP / 131 Shop / 808 Reviews duy nhất trên Etsy (chỉ 16.2% nhấn low-smoke/coreless, 15.4% nhấn allergy/headache-safe; 5 nỗi đau gây 1★–4★: lệch kỳ vọng mùi, đế đốt không hứng hết tàn/nhẹ dễ đổ, sai chất liệu, giao chậm, sample thiếu tên mùi).
- **Must-Keep:** Bảo toàn contract của `scripts/verify-assets.js` (4 SVG Ø60mm với `66mm x 66mm`, `viewBox="0 0 66 66"`, `layer-*`, `data-role="brand-name"`) và tách biệt `/store/index.html` (khách hàng, không link nội bộ) vs `/preview/index.html` (nội bộ).
