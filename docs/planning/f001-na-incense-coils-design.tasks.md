# Tasks: F-001 — North America Incense Coils Messaging & Round Box Label Design

## Batch 1 — Messaging Evaluation & 60mm Print-Ready SVG Suite
- [ ] **T-0001** (`US-001`): Tạo `docs/north-america-messaging-evaluation.md` — đánh giá toàn diện thông điệp incense thị trường Bắc Mỹ cho nhang vòng trầm hương (coils vs sticks, bẫy nhang muỗi, Slow Ritual & Clean Burn, Copywriting Bank, checklist nhãn FTC/CPSC).
- [ ] **T-0002** (`US-002`): Tạo `designs/svg/lid-concept-01-enso-spiral.svg` — mặt nắp tròn 60mm (66mm w/ bleed), phong cách *Ensō Coil & Hanko Seal* (giấy washi `#F4EFE6`, vòng xoắn nét cọ, triện đỏ trầm).
- [ ] **T-0003** (`US-002`): Tạo `designs/svg/lid-concept-02-hanko-minimal.svg` — mặt nắp tròn 60mm (66mm w/ bleed), phong cách *Sumi Charcoal & Negative Space* (nền `#1E1D1A`, khoảng trắng lớn, chữ vàng cát).
- [ ] **T-0004** (`US-002`): Tạo `designs/svg/lid-concept-03-kodo-crest.svg` — mặt nắp tròn 60mm (66mm w/ bleed), phong cách *Kōdō Concentric Crest* (nền `#EFE9DD`, vòng đồng tâm mảnh gợi khoanh nhang & làn khói).
- [ ] **T-0005** (`US-003`): Tạo `designs/svg/base-label-na-compliance.svg` — mặt đáy tròn 60mm (66mm w/ bleed) chứa đủ thông số nhãn thương mại Bắc Mỹ (Net Wt oz/g, burn time, Bamboo-Free, safety warning, origin).

## Batch 2 — Interactive Preview, Mockups & Static Verification
- [ ] **T-0006** (`US-004`): Tạo `preview/index.html` — trang preview tĩnh zero-build (hiển thị 1:1 60mm, test thumbnail 120px/240px, bật/tắt `layer-dieline`, đổi nhanh `data-role="brand-name"`, export SVG).
- [ ] **T-0007** (`US-004`): Sinh 2 ảnh mockup PNG (`designs/mockups/round-box-mockup-washi.png`, `designs/mockups/round-box-mockup-sumi.png`) bằng `image-generator`.
- [ ] **T-0008** (`Verify`): Tạo và chạy `scripts/verify-assets.js` để kiểm chứng tĩnh XML/SVG, kích thước `66mm`/`viewBox="0 0 66 66"`, 4 layer chuẩn, `data-role="brand-name"`, cú pháp JS trong `preview/index.html`, và assertion các file SVG/mockup không chứa cụm từ liên quan lọ tinh dầu (`essential oil`, `tinh dầu`, `diffuser`).
