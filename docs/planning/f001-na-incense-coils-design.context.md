# Context: F-001 — North America Incense Coils Messaging & Round Box Label Design

## Elicitation
- **Problem:** Sản phẩm nhang vòng trầm hương (*agarwood incense coils*, không lõi tre, không phải dạng que) dễ bị khách Bắc Mỹ hiểu nhầm là nhang que giá rẻ, nhang muỗi hoặc đồ tâm linh nhiều khói; cần đánh giá thông điệp chuẩn Bắc Mỹ và thiết kế mặt tròn nhỏ cho hộp nhang.
- **Goal:** Hoàn thiện báo cáo đánh giá thông điệp Bắc Mỹ (Shopify DTC + Etsy/Boutique) + bộ thiết kế nhãn tròn 60mm SVG chuẩn in ấn (3 phương án mặt nắp + 1 mặt đáy chuẩn thông số) + HTML preview + mockup PNG.
- **Scope IN:** Báo cáo đánh giá thông điệp Bắc Mỹ; 3 SVG mặt nắp tròn 60mm (Wabi-sabi / Japanese Incense, *Slow Ritual & Clean Burn*); 1 SVG mặt đáy tròn 60mm chuẩn nhãn Bắc Mỹ; trang `preview/index.html` (1:1 scale, thumbnail test, đổi placeholder brand, export SVG); 2 ảnh mockup PNG hộp nhang vòng tròn nhỏ.
- **Scope OUT:** Tem/nhãn lọ tinh dầu (user loại trừ rõ); khuôn bế CAD công nghiệp; tư vấn pháp lý chính thức.
- **Constraints:** Đường kính chuẩn 60mm (+3mm bleed = 66mm, safe zone 54mm); tên thương hiệu dùng placeholder (`KŌ` / `TRẦM`) tách qua `data-role="brand-name"`; không dùng browser test.

## Key Decisions
- **ADR-001:** Hệ tọa độ Vector `1mm:1unit` (`66mm × 66mm`, `viewBox="0 0 66 66"`), 4 layer chuẩn (`layer-background`, `layer-artwork`, `layer-typography`, `layer-dieline`), tách mặt nắp tối giản vs mặt đáy tuân thủ nhãn Bắc Mỹ.
