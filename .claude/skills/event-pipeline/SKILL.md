---
name: event-pipeline
description: Chạy toàn bộ quy trình lên sự kiện cho brand (5 bước) từ một mục tiêu/ý tưởng sự kiện, dừng xin xác nhận giữa mỗi bước. Dùng khi muốn lên một sự kiện "từ đầu tới cuối".
---

# Event Pipeline (Orchestrator)

## Ràng buộc bắt buộc

1. Toàn bộ output của các bước con phải bằng **tiếng Việt**, phù hợp thị trường Việt Nam.
2. Trước khi gọi bước đầu tiên, đọc toàn bộ `brand/` để nắm thông tin thương hiệu.

## Input

- Mục tiêu / ý tưởng sự kiện và hình thức (Online webinar/livestream hoặc Offline hội thảo/launch).
- `slug`: tên định danh kebab-case cho sự kiện (tự đề xuất nếu người dùng không cung cấp, rồi xác nhận lại).

## Quy trình

Chạy lần lượt 5 skill theo đúng thứ tự, **không bỏ bước, không chạy song song**:

1. `event-concept` → `output/event/01-concept/<slug>.md`
2. `event-plan` → `output/event/02-plan/<slug>.md`
3. `event-promo` → `output/event/03-promo/<slug>.md`
4. `event-script` → `output/event/04-script/<slug>.md`
5. `event-review` → `output/event/05-review/<slug>.md`

## Điểm dừng xác nhận (BẮT BUỘC)

Sau khi hoàn thành **mỗi bước**:

1. Tóm tắt ngắn gọn (3-5 dòng) nội dung vừa tạo + đường dẫn file output.
2. Dùng AskUserQuestion hỏi người dùng chọn 1 trong: **Tiếp tục bước kế tiếp / Sửa lại bước này / Dừng pipeline**.
3. Nếu chọn "Sửa lại": gọi lại đúng skill của bước đó với phản hồi của người dùng, KHÔNG tự qua bước sau.
4. Nếu chọn "Dừng": kết thúc, không gọi các bước còn lại.
5. Chỉ khi người dùng chọn "Tiếp tục" mới gọi bước kế tiếp.

Không tự động chạy hết 5 bước liên tục mà không hỏi — đây là yêu cầu kiểm soát cốt lõi của quy trình.