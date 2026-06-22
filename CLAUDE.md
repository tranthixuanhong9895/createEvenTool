# — Quy trình Content chuẩn SEO (Agentic Pipeline)

Workspace này vận hành quy trình sản xuất content SEO cho thương hiệu \*\*\*\*, gồm 6 công đoạn nối tiếp. Mỗi công đoạn là 1 skill độc lập, có thể gọi riêng để kiểm soát từng bước, hoặc chạy `seo-pipeline` để làm full quy trình với điểm dừng xác nhận giữa mỗi bước.

## Quy tắc bắt buộc (áp dụng cho MỌI skill)

1. **Output bằng tiếng Việt** — toàn bộ nội dung tạo ra ở cả 6 bước phải viết bằng tiếng Việt, văn phong và dữ liệu (đối thủ, search intent, ví dụ, số liệu) phù hợp **thị trường Việt Nam**.
2. **Đọc `brand/` trước khi viết** — mọi skill phải đọc thông tin thương hiệu trong `brand/` trước khi tạo output, để bám đúng giọng văn, USP, đối tượng khách hàng của .

## 6 công đoạn

| #   | Công đoạn                             | Skill                                                          | Input           | Output                              |
| --- | ------------------------------------- | -------------------------------------------------------------- | --------------- | ----------------------------------- |
| 1   | Research                              | [seo-research](.claude/skills/seo-research/SKILL.md)           | từ khóa/chủ đề  | `output/01-research/<slug>.md`      |
| 2   | Outline & Article Methodology (brief) | [seo-outline-brief](.claude/skills/seo-outline-brief/SKILL.md) | output bước 1   | `output/02-outline-brief/<slug>.md` |
| 3   | Draft content                         | [seo-draft](.claude/skills/seo-draft/SKILL.md)                 | output bước 2   | `output/03-draft/<slug>.md`         |
| 4   | Fact-check                            | [seo-factcheck](.claude/skills/seo-factcheck/SKILL.md)         | output bước 3   | `output/04-factcheck/<slug>.md`     |
| 5   | Humanize                              | [seo-humanize](.claude/skills/seo-humanize/SKILL.md)           | output bước 3+4 | `output/05-humanize/<slug>.md`      |
| 6   | Media + Internal link + Review        | [seo-finalize](.claude/skills/seo-finalize/SKILL.md)           | output bước 5   | `output/06-final/<slug>.md`         |

Chạy full pipeline (có dừng xác nhận giữa mỗi bước): [seo-pipeline](.claude/skills/seo-pipeline/SKILL.md)

## Quy ước file & slug

- `slug` là tên định danh ngắn của bài viết (kebab-case, ví dụ `cach-toi-uu-meta-description`), dùng nhất quán xuyên suốt 6 folder trong `output/` để dễ đối chiếu cùng 1 bài qua các bước.
- Mỗi bước ghi ra đúng 1 file `.md` trong folder công đoạn tương ứng dưới `output/`.

# — Quy trình Lên sự kiện cho brand (Event Pipeline)

Song song với quy trình content, workspace có quy trình **lên sự kiện** (event) cho brand, gồm 5 công đoạn nối tiếp. Áp dụng cho cả sự kiện **Online** (webinar/livestream) và **Offline** (hội thảo/lễ ra mắt). Mỗi công đoạn là 1 skill độc lập, hoặc chạy `event-pipeline` để làm full quy trình với điểm dừng xác nhận giữa mỗi bước.

Hai quy tắc bắt buộc ở trên (output tiếng Việt + đọc `brand/` trước khi viết) áp dụng đầy đủ cho mọi skill event.

## 5 công đoạn (event)

| #   | Công đoạn                       | Skill                                                        | Input            | Output                                  |
| --- | ------------------------------- | ----------------------------------------------------------- | ---------------- | --------------------------------------- |
| 1   | Concept & Ý tưởng               | [event-concept](.claude/skills/event-concept/SKILL.md)      | mục tiêu sự kiện | `output/event/01-concept/<slug>.md`     |
| 2   | Kế hoạch tổ chức                | [event-plan](.claude/skills/event-plan/SKILL.md)            | output bước 1    | `output/event/02-plan/<slug>.md`        |
| 3   | Nội dung truyền thông           | [event-promo](.claude/skills/event-promo/SKILL.md)          | output bước 1+2  | `output/event/03-promo/<slug>.md`       |
| 4   | Kịch bản & rundown chạy event   | [event-script](.claude/skills/event-script/SKILL.md)        | output bước 1-3  | `output/event/04-script/<slug>.md`      |
| 5   | Review & sau sự kiện            | [event-review](.claude/skills/event-review/SKILL.md)        | output bước 1+2  | `output/event/05-review/<slug>.md`      |

Chạy full pipeline (có dừng xác nhận giữa mỗi bước): [event-pipeline](.claude/skills/event-pipeline/SKILL.md)

`slug` của sự kiện dùng nhất quán xuyên suốt 5 folder trong `output/event/`. Mỗi bước ghi ra đúng 1 file `.md` trong folder công đoạn tương ứng.

## Folder tham chiếu

- `brand/` — thông tin thương hiệu (brand voice, USP, đối tượng khách hàng, internal link map...). Methodology của từng skill phụ thuộc vào nội dung này.
- `references/sample-articles-gtv/` — bài viết mẫu thực tế trên website , dùng để bắt văn phong khi viết draft/humanize.
- `references/sample-outline-am/` — outline AM mẫu, dùng để định hình cấu trúc ở bước outline-brief.

## Methodology

Mỗi SKILL.md hiện chỉ có khung input/output + placeholder `TODO`. Methodology chi tiết (tiêu chí research, cấu trúc outline AM, checklist fact-check, quy tắc humanize, quy tắc chọn ảnh/internal link...) sẽ do người dùng cung cấp và điền trực tiếp vào từng SKILL.md.
