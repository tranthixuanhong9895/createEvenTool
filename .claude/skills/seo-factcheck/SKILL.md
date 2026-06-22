---
name: seo-factcheck
description: Bước 4 của quy trình content SEO  — fact-check draft đã viết, tạo báo cáo các claim cần verify. Dùng sau khi đã có file draft cho 1 bài viết.
---

# SEO Fact-check

## Ràng buộc bắt buộc

1. Output phải bằng **tiếng Việt**.

## Input

- `output/03-draft/<slug>.md` (bắt buộc phải tồn tại).

## Output

File duy nhất: `output/04-factcheck/<slug>.md` — báo cáo fact-check, **không sửa trực tiếp file draft**:

```markdown
# Fact-check Report: <chủ đề>

## Claim cần verify

| Claim trong draft | Nguồn đối chiếu | Kết luận (Đúng / Sai / Cần xem lại) | Đề xuất sửa |
| ----------------- | --------------- | ----------------------------------- | ----------- |

## Tổng kết

...
```

## Công cụ search — Firecrawl (MCP)

Để đối chiếu claim với nguồn thực tế, skill này dùng **Firecrawl MCP server** (cấu hình ở `.mcp.json`):

- `firecrawl_search` — tìm nguồn đối chiếu cho từng claim (đặt `lang: "vi"`, `country: "vn"` khi claim thuộc bối cảnh VN).
- `firecrawl_scrape` — cào nội dung trang nguồn để xác minh con số/khẳng định cụ thể, lấy URL điền vào cột **Nguồn đối chiếu**.

Mỗi kết luận Đúng/Sai/Cần xem lại nên kèm URL nguồn đã scrape/search được. Nếu Firecrawl chưa sẵn sàng (thiếu `FIRECRAWL_API_KEY`), nêu rõ claim nào chưa verify được vì thiếu công cụ.

## Methodology

> TODO: Điền checklist fact-check của ở đây (loại claim cần check, nguồn đối chiếu ưu tiên, tiêu chí đánh giá độ tin cậy nguồn, v.v.)
