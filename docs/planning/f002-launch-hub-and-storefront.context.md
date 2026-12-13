# Context: F-002 — ZenCue Launch Hub & Customer Test Storefront

## Elicitation
- **Problem:** `preview/index.html` đã có 7 section dài liền mạch (SVG box, Reddit insights, Etsy scorecard, Product positioning) nhưng chưa chia tab theo giai đoạn tung sản phẩm, chưa có 3 Etsy listing hoàn chỉnh (Title, 13 Tags, Description, Giá CAD), chưa tách rõ Marketing (Nhãn hiệu vs. Thư gửi khách hàng), chưa chỉnh sửa/lưu trực tiếp trên web, và chưa có website riêng cho khách hàng test.
- **Goal:** Hệ thống hóa Internal Hub tại `preview/index.html` thành các tab theo giai đoạn tung hàng (kèm chỉnh sửa inline + `localStorage` + Export JSON) và xây dựng Customer Test Storefront tại `index.html` để gửi link cho khách hàng thử nghiệm tại Canada/US.
- **Scope IN:**
  - Chia tab theo giai đoạn trong `preview/index.html`: `1. Ý tưởng & Nghiên cứu`, `2. Kế hoạch Tung hàng`, `3. Marketing (Nhãn hiệu & Thư khách hàng)`, `4. Etsy Listings (3 SKU)`, `5. Bao bì & SVG Studio`.
  - Tạo sẵn 3 Etsy Listing đầy đủ (Title, 13 Tags, Description, Giá đề xuất CAD + Free Ship): Hero Lay-Flat Kit (`$45 CAD`), Coreless Sticks Refill (`$27 CAD`), Gift / Couple Bundle (`$79 CAD`).
  - Inline edit + `localStorage` persistence + Export JSON / Reset Defaults trên Internal Hub.
  - Customer Test Storefront tại `index.html` cho `ZenCue` (Lay-Flat Agarwood Incense Kit, cách đốt nằm ngang trên đệm chống cháy, so sánh sạch vs nhang tẩm, 3 gói lựa chọn, form đăng ký đặt trước / nhận mẫu test hoặc link Etsy).
- **Scope OUT:** Thanh toán trực tuyến (Stripe/Shopify Checkout), backend/database, thay đổi 4 file SVG gốc trong `designs/svg/`, thay đổi logic `scripts/verify-assets.js`.
- **Constraints:** Vanilla HTML/CSS/JS thuần, giữ nguyên toàn bộ assertions trong `scripts/verify-assets.js` (`id="brandInput"`, `export-btn`, SVG 66mm).

## Architecture Summary
- **Pattern:** Static Multi-Page Vanilla Architecture (`index.html` = Customer Storefront; `preview/index.html` = Tabbed Internal Launch Hub).
- **ADR:** [ADR-002-tabbed-launch-hub-and-root-storefront.md](../adr/ADR-002-tabbed-launch-hub-and-root-storefront.md)
