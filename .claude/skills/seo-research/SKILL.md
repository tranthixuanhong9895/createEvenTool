---
name: seo-research
description: Bước 1 của quy trình content SEO  — research từ khóa, search intent, đối thủ, gaps cơ hội cho 1 chủ đề/từ khóa. Dùng khi người dùng muốn bắt đầu nghiên cứu cho 1 bài viết SEO mới.
---

# SEO Research

## Ràng buộc bắt buộc

1. Output phải bằng **tiếng Việt**, dữ liệu/đối thủ/nguồn tham khảo phù hợp **thị trường Việt Nam**.
2. Đọc `brand/` trước khi research, để định hướng góc nhìn phù hợp với .

## Input

- Chủ đề / từ khóa chính.
- (Tùy chọn) đối thủ cụ thể cần phân tích.
- `slug` của bài viết.

## Output

File duy nhất: `output/01-research/<slug>.md`, gồm các mục:

```markdown
# Research: <chủ đề>

## Search Intent

...

## Top-ranking Competitors (thị trường VN)

...

## Keyword Cluster / Search Volume

...

## Câu hỏi người dùng thường gặp (People Also Ask)

...

## Gaps / Cơ hội nội dung

...
```

## Công cụ search — Firecrawl (MCP)

Skill này dùng **Firecrawl MCP server** (đã cấu hình ở `.mcp.json`, scope project) để thu thập dữ liệu thực tế từ web thị trường VN thay vì viết chay:

- `firecrawl_search` — search Google/web theo từ khóa, lấy danh sách kết quả top-ranking (dùng cho mục **Top-ranking Competitors** và **People Also Ask**). Đặt `lang: "vi"`, `country: "vn"` để ra kết quả thị trường Việt Nam.
- `firecrawl_scrape` — cào nội dung 1 URL đối thủ cụ thể (heading, độ dài, cách triển khai) để phân tích **Gaps / Cơ hội nội dung**.
- `firecrawl_map` — liệt kê nhanh các URL trong 1 site đối thủ để tìm bài cùng chủ đề.

Nếu Firecrawl MCP chưa sẵn sàng (thiếu `FIRECRAWL_API_KEY`), báo cho người dùng trước khi tiếp tục bằng dữ liệu suy đoán.

## Methodology

> TODO: Điền methodology research chi tiết của ở đây (nguồn dữ liệu, công cụ dùng để research, tiêu chí chọn từ khóa chính/phụ, cách đánh giá đối thủ, v.v.)
