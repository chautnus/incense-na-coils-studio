# Context: F-003 — Customer Messaging Hierarchy Re-Architecture

## Elicitation
- **Problem:** `store/index.html` và một phần copy ở `preview/index.html` đang đặt tính năng phụ trợ (`Lay-Flat`, `Zero Ash Mess`) lên vị trí Hero (#1), làm lu mờ lợi ích cốt lõi (trải nghiệm hương trầm Việt Nam nguyên bản & sự tĩnh tại 15–20 phút).
- **Goal:** Tái cấu trúc thứ tự thông điệp theo tháp giá trị 5 tầng dựa trên tâm lý học hành vi mua hàng Bắc Mỹ (North America Consumer Psychology), đồng bộ giữa `store/index.html` và Tab Marketing + 3 Etsy Listings trong `preview/index.html`.
- **Behavioral Analysis (Why Benefit-First Wins):**
  1. *Desire precedes friction removal:* Khách hàng Bắc Mỹ tìm kiếm trạng thái *"beautiful air"*, *"quiet luxury"*, và hương *Oud / Agarwood* thật để thư giãn hoặc tập trung. Không ai mua nhang $45 CAD chỉ vì "không rơi tàn" — không rơi tàn chỉ giúp họ không do dự khi bấm mua.
  2. *Price anchoring at $45 CAD:* Giá $45 CAD chỉ hợp lý khi gắn với **100% Pure Vietnamese Aquilaria crassna** (gỗ trầm thật, không lõi tre, không tẩm hương liệu) và **tác động cảm xúc/không gian** (warm woody calm, zero headache).
  3. *Lay-Flat & Fireproof Mat as Tier-4 Proof:* Đặt xuống phần *Thoughtful Craft / Burn Design* để chốt hạ niềm tin ("đẹp, thơm thật, và còn sạch sẽ gọn gàng").
- **Scope IN:** `store/index.html`, Tab 3 (`Marketing`) và Tab 4 (`Etsy Listings`) trong `preview/index.html`.
- **Scope OUT:** Không đổi giá bán CAD, không đổi SVG 66mm, không đổi Tab 1/2/5 của `preview/index.html`.

## Architecture Summary
- **ADR:** [ADR-003-benefit-first-messaging-hierarchy.md](../adr/ADR-003-benefit-first-messaging-hierarchy.md)
