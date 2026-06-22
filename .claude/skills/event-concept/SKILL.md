---
name: event-concept
description: Bước 1 của quy trình lên sự kiện cho brand — chốt concept, ý tưởng chủ đạo, mục tiêu và thông điệp cốt lõi cho 1 sự kiện (online webinar/livestream hoặc offline hội thảo/launch). Dùng khi bắt đầu lên một sự kiện mới.
---

# Event Concept (Ý tưởng & Concept)

## Ràng buộc bắt buộc

1. Output phải bằng **tiếng Việt**, ý tưởng/ngôn ngữ/ví dụ phù hợp **thị trường Việt Nam**.
2. Đọc `brand/` trước khi lên concept, để concept bám đúng brand voice, USP, đối tượng khách hàng của brand.

## Input

- Mục tiêu sự kiện (ví dụ: ra mắt sản phẩm, tăng nhận diện, thu lead, tri ân khách hàng).
- Hình thức: **Online** (webinar/livestream/workshop online) hoặc **Offline** (hội thảo/lễ ra mắt/workshop tại địa điểm).
- (Tùy chọn) đối tượng tham dự, thời điểm/quy mô dự kiến, ngân sách khung.
- `slug`: tên định danh kebab-case cho sự kiện (dùng nhất quán xuyên suốt 5 bước).

## Output

File duy nhất: `output/event/01-concept/<slug>.md`, gồm các mục:

```markdown
# Concept sự kiện: <tên sự kiện>

## Tổng quan
- Hình thức: Online / Offline
- Mục tiêu chính + KPI dự kiến
- Đối tượng tham dự mục tiêu

## Ý tưởng chủ đạo (Big Idea)
...

## Thông điệp cốt lõi (Key Message)
...

## Tên sự kiện & tagline (3-5 phương án)
...

## Trải nghiệm / điểm nhấn chính
...

## Lý do phù hợp với brand
> Liên kết tới USP, brand voice, đối tượng khách hàng trong `brand/`.
```

## Methodology

> Khung dưới đây được đúc kết từ concept mẫu chuẩn của brand: **"Ghé Thăm Chính Mình"** (sự kiện triển lãm truyền thông cho chiến dịch trữ trứng). Xem file đầy đủ tại `output/event/01-concept/ghe-tham-chinh-minh-full.md` để tham chiếu văn phong & độ sâu mong đợi.

### Nguyên tắc gốc

1. **Bắt đầu từ insight, không bắt đầu từ ý tưởng.** Tìm đúng rào cản tâm lý thật của đối tượng rồi mới sinh ý tưởng. Insight tốt thường lật một ngộ nhận (ví dụ mẫu: "đối tượng không thiếu kiến thức vì lười, mà vì chủ đề không có dấu hiệu cảnh báo nên họ tưởng còn nhiều thời gian" → thiên kiến lạc quan).
2. **Định nghĩa Nhiệm vụ (Job-to-be-done) của sự kiện** trước khi nghĩ trải nghiệm: sự kiện này phải _làm được điều gì_ mà các kênh khác không làm được? (ví dụ mẫu: biến cái vô hình/trừu tượng thành cái hữu hình, chạm được, nhìn thấy được).
3. **Concept là một cú lật (twist), không phải một mô tả.** Big Idea mạnh khi nó đảo điểm nhìn quen thuộc của khách (ví dụ mẫu: "bạn chăm chút mọi thứ nhìn thấy được — da, dáng — nhưng chưa từng ghé thăm cái bên trong").
4. **Mọi yếu tố phải truy ngược về `brand/`**: brand voice (mẫu: "trao quyền, không hù dọa"), USP, key message của chiến dịch lớn. Concept sự kiện là một _điểm chạm_ trong phễu chiến dịch, không đứng một mình.

### Khung brainstorm Big Idea

- **Xây một ẩn dụ/thế giới xuyên suốt** ("conceptual metaphor") để gói toàn bộ kiến thức khô khan vào một hệ hình ảnh dễ cảm (mẫu: cơ thể = "nhà máy", trứng = "kho dự trữ", hormone = "kỹ sư"...). Đặt tên cho các "nhân vật vận hành" để nhân cách hóa kiến thức.
- **Map ẩn dụ ↔ sự thật cần truyền tải**: mỗi điểm nhấn trải nghiệm phải khóa chặt vào một thông điệp/kiến thức thật (mẫu: trò bịt mắt bắt dê = "AMH chỉ đếm số lượng, không nhìn ra chất lượng"). Tránh ẩn dụ chỉ để đẹp mà rỗng nghĩa.
- **Thiết kế trải nghiệm theo phễu nhận thức**: sắp xếp các lớp/trạm tăng dần độ sâu theo đúng hành trình tâm lý (mẫu: Cảm nhận → Cảm xúc → Tri thức, tương ứng tò mò → hiểu → quyết định chủ động).

### Cấu trúc concept (mỗi mục cần có)

| Mục | Yêu cầu chất lượng |
| --- | --- |
| **Insight + Nhiệm vụ** | 1 insight sắc (lật ngộ nhận) + 1 câu định nghĩa việc sự kiện phải làm |
| **Tên sự kiện + hook** | Tên ngắn, đa tầng nghĩa; kèm 1 câu hook mở (storytelling) đặt ngay dưới tên |
| **Key Message** | Bám thẳng key message chiến dịch + 2-3 thông điệp hỗ trợ tại sự kiện |
| **Tổng quan** | Hình thức (online/offline) + bối cảnh chiến dịch (event nằm ở giai đoạn nào của phễu) |
| **Mục tiêu + KPI** | KPI **đo được, có con số** (số khách, % hoàn thành, % tương tác, % UGC...) chứ không nói chung chung |
| **Đối tượng + Buyer Persona** | 2 phân khúc có tên riêng, ghi rõ **động cơ đến** và **rào cản tâm lý cần phá** của từng nhóm |
| **Big Idea** | Thế giới ẩn dụ + cú lật + cách map ẩn dụ ↔ kiến thức |
| **Phases / Key Tactics** | Dòng chảy theo thời gian (trước → trong → sau sự kiện) |
| **Ý nghĩa tên** | Phân tích từng tầng nghĩa, chứng minh tên gói trọn Big Idea & brand voice |
| **Tagline theo kênh** | 3-5 phương án, mỗi cái ghi rõ **sắc thái & nơi dùng** (tagline chủ đạo vs bổ trợ vs CTA/hashtag) |
| **Trải nghiệm / điểm nhấn** | Flow tham quan + map từng điểm nhấn vào 1 chặng phễu nhận thức |

### Checklist tự kiểm trước khi chốt

- [ ] Concept lật được một ngộ nhận của đối tượng (có cú twist), không chỉ "đẹp".
- [ ] Mỗi điểm nhấn trải nghiệm khóa vào đúng 1 thông điệp/kiến thức thật.
- [ ] Trải nghiệm xếp theo phễu nhận thức tăng dần (tò mò → hiểu → hành động).
- [ ] KPI đo được bằng con số.
- [ ] Buyer persona có động cơ + rào cản tâm lý rõ cho từng phân khúc.
- [ ] Tên & tagline khớp brand voice trong `brand/`; tagline phân theo kênh/ngữ cảnh.
- [ ] Concept nêu rõ event nằm ở giai đoạn nào của chiến dịch lớn (không đứng một mình).