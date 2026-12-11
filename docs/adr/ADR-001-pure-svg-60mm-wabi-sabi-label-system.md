# ADR-001: Hệ tọa độ Vector 1mm:1unit & Kiến trúc Layer cho Nhãn Tròn 60mm Hộp Nhang Vòng

- **Status:** Accepted
- **Date:** 2026-12-10
- **Feature:** F-001 (`f001-na-incense-coils-design`)

## Context
Mặt hộp nhang vòng trầm hương có dạng hình tròn nhỏ (đường kính thành phẩm Ø60mm). Khi bán tại Bắc Mỹ qua Shopify DTC và Etsy/Boutique, thiết kế mặt nắp phải đạt thẩm mỹ Wabi-sabi tối giản, đọc rõ trên ảnh thumbnail 120px–240px, đồng thời file thiết kế phải mang đi in ấn/bế tròn được ngay và dễ thay tên thương hiệu placeholder.

## Decision
1. **Quy chuẩn hệ tọa độ SVG (`1 unit = 1 mm`):**
   - `width="66mm" height="66mm" viewBox="0 0 66 66"`, tâm `(33, 33)`.
   - Bleed (+3mm): `r="33"` (Ø66mm).
   - Trim / Die-cut: `r="30"` (Ø60mm).
   - Safe Zone: `r="27"` (Ø54mm).
2. **Cấu trúc 4 Layer chuẩn:**
   - `<g id="layer-background">`
   - `<g id="layer-artwork">`
   - `<g id="layer-typography">` (gắn `data-role="brand-name"` cho tên brand placeholder)
   - `<g id="layer-dieline">` (nét đứt chỉ dẫn cắt/an toàn, bật/tắt được)
3. **Phân tách Mặt Nắp (Front Lid) vs Mặt Đáy (Bottom Base):**
   - Mặt nắp giữ tối đa biểu tượng + tên brand + 1–3 từ khóa ngắn (`Agarwood Coils`, `Slow Ritual`).
   - Mặt đáy chứa đầy đủ thông số thương mại Bắc Mỹ (Net Wt `oz / g`, số khoanh & thời gian cháy, `100% Pure Agarwood • Bamboo-Free`, cảnh báo an toàn, xuất xứ).

## Consequences
- Bản vẽ mở đúng kích thước vật lý trong mọi phần mềm chế bản; mặt nắp không bị rối chữ trên thumbnail nhỏ.
- Nếu đổi đường kính hộp (vd Ø50mm/Ø70mm), cần scale hoặc điều chỉnh bán kính theo tâm.
