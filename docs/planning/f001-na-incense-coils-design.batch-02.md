# Batch 02 — Interactive Preview, Mockups & Static Verification

- **Feature:** F-001 (`f001-na-incense-coils-design`)
- **Tasks:** `T-0006` .. `T-0008`

## Deliverables
1. `preview/index.html`
2. `designs/mockups/round-box-mockup-washi.png`
3. `designs/mockups/round-box-mockup-sumi.png`
4. `scripts/verify-assets.js`

## Verification
- Chạy `node scripts/verify-assets.js` trả về exit code 0, mọi assertion PASS.
- Chạy `node -c` kiểm tra cú pháp script JS trích xuất và `scripts/verify-assets.js`.
- `verify-assets.js` phải assertion: không file SVG nào trong `designs/svg/` chứa cụm từ liên quan lọ tinh dầu (`essential oil`, `tinh dầu`, `diffuser`), kế thừa tiêu chí "Không nhắc đến lọ tinh dầu" đã nêu ở batch-01.
- Không tự ý mở browser để test (tuân thủ rule global).
