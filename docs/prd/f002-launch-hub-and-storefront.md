# PRD: F-002 — ZenCue Launch Hub & Customer Test Storefront

## 1. Overview
- **Problem:** Thông tin nghiên cứu thị trường, thiết kế bao bì, định vị sản phẩm và kế hoạch tung hàng đang nằm dàn trải trên một trang dài tại `preview/index.html`. Chưa có 3 bộ listing Etsy Canada hoàn chỉnh, chưa tách riêng phần Marketing (Nhãn hiệu & Thư gửi khách hàng), chưa chỉnh sửa trực tiếp được trên web, và chưa có trang web riêng dành cho khách hàng test sản phẩm.
- **Success Metrics:**
  - 100% nội dung nghiên cứu & kế hoạch được phân vào 5 tab rõ ràng trên `preview/index.html`.
  - 3 listing Etsy (Hero Kit `$45 CAD`, Refill `$27 CAD`, Couple/Gift Set `$79 CAD`) có đủ Title (≤140 ký tự), 13 Tags (≤20 ký tự/tag), Description, và nút Copy nhanh.
  - Người dùng chỉnh sửa trực tiếp nội dung kế hoạch/listing trên web, tự động lưu vào `localStorage`, và xuất được file JSON backup.
  - Website khách hàng tại `index.html` tải độc lập, trình bày rõ cơ chế đốt nằm ngang + đệm chống cháy, có nút đặt hàng/đăng ký test hoạt động.

## 2. User Stories
- **US-005:** As a founder, I want the internal hub (`preview/index.html`) organized into product-launch stage tabs so I can review each phase cleanly without endless scrolling.
- **US-006:** As a founder, I want to edit launch plan checklists, marketing brand/customer letters, and listing copy inline on the internal hub (persisted in `localStorage` with JSON export/reset) so I can iterate before publishing on Etsy.
- **US-007:** As a seller on Etsy Canada, I want 3 ready-to-publish listings (Title, 13 Tags, Description, CAD Pricing & Margin breakdown) pre-loaded on the internal hub so I can copy-paste directly into Etsy.
- **US-008:** As a prospective customer in Canada/US, I want a dedicated, clean ZenCue storefront (`index.html`) explaining the lay-flat fireproof-mat burn, pure Vietnamese agarwood origin, and package options so I can test the offer and submit interest/order requests.

## 3. Out of Scope
- Payment gateway integration (Stripe/PayPal), backend API/database, user login, or altering `designs/svg/*.svg` and `scripts/verify-assets.js`.
