---
name: seo-finalize
description: Bước 6 (cuối) của quy trình content SEO  — chèn gợi ý media (ảnh/video), internal link, và review checklist cuối cùng. Dùng sau khi đã có file humanize cho 1 bài viết.
---

# SEO Finalize (Media + Internal link + Review)

## Ràng buộc bắt buộc

1. Output phải bằng **tiếng Việt**, phù hợp thị trường Việt Nam.
2. Đọc `brand/` trước khi viết, đặc biệt phần internal link map nếu có.

## Input

- `output/05-humanize/<slug>.md` (bắt buộc phải tồn tại).
- `brand/` để lấy danh sách bài viết nội bộ tham khảo cho internal link (nếu `brand/` chưa có danh sách này, hỏi người dùng trước khi tự suy đoán).

## Output

File duy nhất: `output/06-final/<slug>.md`, gồm:

```markdown
# Final: <chủ đề>

<Nội dung bài viết hoàn chỉnh, đã chèn:>

- [Gợi ý ảnh/video: mô tả chi tiết nội dung cần chèn tại vị trí này]
- [Internal link: anchor text -> bài viết nội bộ liên quan]

## Checklist Review cuối

- [ ] SEO on-page (title, meta description, heading, mật độ từ khóa)
- [ ] Độ dài bài viết đạt mục tiêu
- [ ] Heading đúng cấu trúc outline
- [ ] Internal link đầy đủ, không gãy
- [ ] Media gợi ý hợp lý theo nội dung
```

## Methodology

> TODO: Điền tiêu chí chọn ảnh/video, quy tắc internal link, và checklist review chuẩn của ở đây.
