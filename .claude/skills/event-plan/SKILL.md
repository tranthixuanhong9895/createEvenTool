---
name: event-plan
description: Bước 2 của quy trình lên sự kiện cho brand — biến concept thành kế hoạch tổ chức chi tiết (timeline chuẩn bị, ngân sách, phân công nhân sự, checklist hậu cần/kỹ thuật). Dùng sau khi đã có file concept cho sự kiện.
---

# Event Plan (Kế hoạch tổ chức)

## Ràng buộc bắt buộc

1. Output phải bằng **tiếng Việt**, hạng mục/đơn vị (VNĐ)/nhà cung cấp phù hợp **thị trường Việt Nam**.
2. Đọc `brand/` trước khi lập kế hoạch, để quy mô/ngân sách/cách triển khai đúng với brand.

## Input

- File concept bước 1: `output/event/01-concept/<slug>.md`.
- (Tùy chọn) ngày tổ chức cụ thể, ngân sách trần, số lượng nhân sự khả dụng.
- `slug` của sự kiện.

## Output

File duy nhất: `output/event/02-plan/<slug>.md`, gồm các mục:

```markdown
# Kế hoạch tổ chức: <tên sự kiện>

## Timeline chuẩn bị (đếm ngược theo tuần/ngày tới ngày D)
| Mốc | Hạng mục | Người phụ trách | Deadline |

## Ngân sách dự kiến (VNĐ)
| Hạng mục | Mô tả | Đơn giá | SL | Thành tiền |

## Phân công nhân sự (RACI)
...

## Hạng mục hậu cần
- Offline: địa điểm, set-up, âm thanh/ánh sáng, F&B, quà tặng, an ninh...
- Online: nền tảng (Zoom/YouTube/Fanpage), đường truyền, kịch bản kỹ thuật, dự phòng...

## Rủi ro & phương án dự phòng
...
```

## Methodology

> Khung dưới đây đúc kết từ kế hoạch mẫu chuẩn của brand: **"Ghé Thăm Chính Mình"** (~300 khách, 1 ngày, quán cafe TP.HCM, ngân sách tiền mặt ~11tr). Xem file đầy đủ tại `output/event/02-plan/Ghe_Tham_Chinh_Minh.md` để tham chiếu mức chi tiết mong đợi.

### Nguyên tắc gốc

1. **Plan phải biến mọi điểm nhấn trong concept thành việc-người-deadline.** Đọc kỹ file concept bước 1, liệt kê từng trải nghiệm/trạm/đạo cụ rồi quy ra: cần sản xuất gì, ai làm, khi nào xong.
2. **Phân biệt rõ tiền mặt vs tài trợ/hiện vật.** Liệt kê riêng các hạng mục dựa vào tài trợ (mặt bằng, F&B, chuyên gia, thiết bị...) và KHÔNG cộng vào ngân sách tiền mặt. Ghi rõ cảnh báo: nếu mất tài trợ thì cắt hạng mục nào, giữ phần lõi nào.
3. **Mọi số liệu/nội dung chuyên môn phải có cổng duyệt trước khi in/chiếu.** Với brand y tế: bác sĩ ký duyệt là _gate chặn_ bắt buộc trước khi đặt in (mẫu: cổng chặn D-3 tuần). Tuân `brand/04-guardrail-y-khoa-phap-ly.md`.
4. **Định mức theo `brand/09-muc-tieu-kpi.md` và `brand/08-kenh-va-dinh-dang.md`.** Quy mô, KPI và kênh đăng ký phải khớp brand, không tự đặt.

### Cấu trúc plan (6 mục bắt buộc)

| # | Mục | Yêu cầu chất lượng |
| --- | --- | --- |
| 1 | **Timeline đếm ngược tới ngày D** | Chia 4 giai đoạn (chốt nền tảng → sản xuất nội dung → đạo cụ & truyền thông → nghiệm thu & chạy thử) + ngày D & sau sự kiện. Mỗi dòng: **việc cụ thể / đầu ra cần có / phụ trách / deadline (D-x tuần/ngày)**. Đánh dấu rõ các *cổng chặn* (vd duyệt y khoa trước khi in). |
| 2 | **Ngân sách (VNĐ)** | Chia nhóm (A in ấn, B đạo cụ, C quà, D kỹ thuật...) với bảng **hạng mục / quy cách / đơn giá / SL / thành tiền / nơi mua**. Đơn giá tham khảo thị trường VN thực tế (ghi nguồn: tiệm in, Shopee, chợ chuyên...). Có dòng **dự phòng ~8%** và **tổng tiền mặt**. Tách bảng **tài trợ/hiện vật** riêng. |
| 3 | **Phân công nhân sự** | **Bảng RACI** cho giai đoạn chuẩn bị (R/A/C/I) + **bảng nhân sự ngày D** (vị trí / số người / nhiệm vụ). Có bản đầy đủ và **bản tinh gọn** khi thiếu người. Ghi yêu cầu chung CTV: đến sớm briefing, thuộc thông điệp lõi, tuân guardrail. |
| 4 | **Khung giờ vận hành ngày D** | Bảng theo mốc giờ: set-up → các slot khách → anchor (phim/talkshow) → dọn dẹp. Nếu địa điểm có sức chứa giới hạn → **chia slot đăng ký trước**, không dồn toàn bộ khách. Ghi rõ rundown từng phút thuộc Bước 4. |
| 5 | **Hậu cần** | Offline: sơ đồ luồng (một chiều, có mũi tên) + diện tích từng khu; checklist AV/điện; F&B & quà **định lượng dư 10-20%**; đối tác & pháp lý (disclaimer, guardrail); an toàn-vệ sinh; điểm chạm số (QR check-in/khảo sát trước-sau/Slido/form). Online: nền tảng, đường truyền, kịch bản kỹ thuật, dự phòng. |
| 6 | **Rủi ro & dự phòng** | Bảng: **rủi ro / mức độ / dấu hiệu cảnh báo (trigger) / phương án dự phòng / người phụ trách**. Bắt buộc phủ: quá tải, chuyên gia hủy phút chót, nội dung chưa duyệt, hỏng thiết bị, thiếu đạo cụ, thời tiết (nếu ngoài trời), rủi ro pháp lý, vượt ngân sách, KPI thấp. |

### Định mức & quy ước

- **Vật tư tiêu hao chuẩn bị dư 10–20%** (bóng, sticker, đồ ăn nhẹ, viên trứng...); đạo cụ cố định thì không.
- **Khảo sát "trước" và "sau"** để đo chuyển dịch nhận thức — luôn đưa vào điểm chạm số.
- **Disclaimer giáo dục** ("không thay thế tư vấn y tế cá nhân") in trên standee chốt + slide cuối với event y tế.
- Nêu rõ **bước tiếp theo** ở cuối file (event-promo → event-script).

### Checklist tự kiểm trước khi chốt

- [ ] Mỗi điểm nhấn trong concept đều có dòng việc tương ứng trong timeline (không sót đạo cụ/trạm nào).
- [ ] Timeline có deadline đếm ngược rõ + đánh dấu cổng chặn duyệt nội dung.
- [ ] Ngân sách tách bạch tiền mặt vs tài trợ; có dự phòng; đơn giá sát thị trường VN.
- [ ] Có phương án cắt giảm khi thiếu ngân sách/tài trợ (giữ phần lõi).
- [ ] RACI + nhân sự ngày D đầy đủ; có bản tinh gọn dự phòng.
- [ ] Bảng rủi ro có trigger đo được + người phụ trách cho từng dòng.
- [ ] Hậu cần khớp guardrail pháp lý/y khoa trong `brand/`.
