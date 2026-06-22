---
name: seo-pipeline
description: Chạy toàn bộ quy trình content SEO  (6 bước) từ một từ khóa/chủ đề, dừng xin xác nhận giữa mỗi bước. Dùng khi người dùng muốn làm 1 bài viết "từ đầu tới cuối".
---

# SEO Pipeline (Orchestrator)

## Ràng buộc bắt buộc

1. Toàn bộ output của các bước con phải bằng **tiếng Việt**, phù hợp thị trường Việt Nam.
2. Trước khi gọi bước đầu tiên, đọc toàn bộ `brand/` để nắm thông tin thương hiệu .

## Input

- Chủ đề / từ khóa chính của bài viết.
- `slug`: tên định danh kebab-case cho bài viết (tự đề xuất nếu người dùng không cung cấp, rồi xác nhận lại).

## Quy trình

Chạy lần lượt 6 skill theo đúng thứ tự, **không bỏ bước, không chạy song song**:

1. `seo-research` → `output/01-research/<slug>.md`
2. `seo-outline-brief` → `output/02-outline-brief/<slug>.md`
3. `seo-draft` → `output/03-draft/<slug>.md`
4. `seo-factcheck` → `output/04-factcheck/<slug>.md`
5. `seo-humanize` → `output/05-humanize/<slug>.md`
6. `seo-finalize` → `output/06-final/<slug>.md`

## Điểm dừng xác nhận (BẮT BUỘC)

Sau khi hoàn thành **mỗi bước**:

1. Tóm tắt ngắn gọn (3-5 dòng) nội dung vừa tạo + đường dẫn file output.
2. Dùng AskUserQuestion hỏi người dùng chọn 1 trong: **Tiếp tục bước kế tiếp / Sửa lại bước này / Dừng pipeline**.
3. Nếu chọn "Sửa lại": gọi lại đúng skill của bước đó với phản hồi của người dùng, KHÔNG tự qua bước sau.
4. Nếu chọn "Dừng": kết thúc, không gọi các bước còn lại.
5. Chỉ khi người dùng chọn "Tiếp tục" mới gọi bước kế tiếp.

Không tự động chạy hết 6 bước liên tục mà không hỏi — đây là yêu cầu kiểm soát cốt lõi của quy trình.
