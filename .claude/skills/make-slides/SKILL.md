---
name: make-slides
description: Biến một file nội dung (concept/plan/research/draft... bất kỳ file .md trong output/) thành bộ slide pitch/báo cáo nội bộ để trình bày & xin duyệt. Quy trình 2 bước — ra outline slide dạng Markdown trước cho người dùng chốt, rồi mới chuyển thành PowerPoint (.pptx). Dùng khi cần "làm slide", "lên slide thuyết trình", "tạo bản trình chiếu" từ nội dung đã có.
---

# Make Slides (Tạo slide từ nội dung)

Biến nội dung đã viết (concept sự kiện, kế hoạch, bài research/draft SEO...) thành **bộ slide pitch/báo cáo nội bộ** — để trình bày cho sếp/khách hàng duyệt ý tưởng hoặc báo cáo kế hoạch.

## Ràng buộc bắt buộc

1. Output bằng **tiếng Việt**, văn phong & ví dụ phù hợp **thị trường Việt Nam** (giống mọi skill khác trong workspace).
2. **Đọc `brand/` trước khi làm slide** — bám brand voice, USP, bảng màu nhận diện (hồng `#fd97bd`, cam đào `#f5a071`, nền trắng, chữ nâu đậm `#5f2100`), giọng "trao quyền, không hù dọa".
3. **Tuyệt đối không bịa nội dung mới**: slide chỉ _chắt lọc & cô đọng_ từ file nguồn. Nếu cần dữ liệu chưa có trong nguồn → đánh dấu `[CẦN BỔ SUNG]`, không tự chế.
4. **Guardrail y khoa** (nếu nội dung liên quan sức khỏe sinh sản): tuân thủ [brand/04-guardrail-y-khoa-phap-ly.md](../../../brand/04-guardrail-y-khoa-phap-ly.md) — không hứa "chắc chắn có con", không AMH = "điểm số làm mẹ", không fear appeal. Số liệu y khoa phải đúng như nguồn (đã bác sĩ duyệt).

## Input

- **File nội dung nguồn** (bắt buộc): bất kỳ file `.md` trong `output/` — vd `output/event/01-concept/<slug>.md`, `output/event/02-plan/<slug>.md`, hoặc file SEO.
- (Tùy chọn) đối tượng trình bày (sếp / khách hàng / nội bộ team), số slide mong muốn, thời lượng trình bày.
- `slug` để đặt tên file output nhất quán.

## Quy trình 2 BƯỚC (bắt buộc dừng xin chốt giữa 2 bước)

### BƯỚC A — Outline slide bằng Markdown (ra trước, chờ chốt)

phải kiểm tra `\references\sample-slides`để lấy làm mẫu nếu có trước khi tạo

Tạo file `output/slides/<slug>.md` — mỗi slide là 1 khối, ngăn cách bằng `---`. Đây là bản để người dùng **đọc nhanh, sửa, chốt** trước khi dựng PowerPoint.

Cấu trúc mỗi slide:

```markdown
<!-- Slide N: <vai trò slide, vd "Bìa" / "Vấn đề" / "Giải pháp"> -->

# Tiêu đề slide (1 dòng, mạnh, đúng brand voice)

- Gạch đầu dòng cô đọng (tối đa ~5 bullet/slide)
- Mỗi bullet ≤ ~15 từ, ưu tiên con số/insight

> 🗣 Speaker note: gợi ý lời nói cho người trình bày (không in lên slide)
> 🎨 Visual: gợi ý hình/biểu đồ/nhân vật brand minh họa
```

**Khung slide gợi ý cho slide pitch/báo cáo** (linh hoạt theo nguồn):

1. **Bìa** — tên sự kiện/đề tài + tagline + 1 dòng định vị.
2. **Bối cảnh & vấn đề** — insight, "nỗi đau", số liệu mở.
3. **Mục tiêu & KPI** — đo lường được.
4. **Big Idea / Giải pháp** — ý tưởng cốt lõi, 1 câu.
5. **Chi tiết triển khai** — 3 trạm / timeline / hạng mục (mỗi nhóm 1 slide, đừng nhồi).
6. **Ngân sách & nguồn lực** (nếu là plan).
7. **Lý do phù hợp brand** — bám USP/voice.
8. **Bước tiếp theo / kêu gọi duyệt** — slide chốt.

Quy tắc cô đọng: **1 ý lớn / 1 slide**; bê nguyên đoạn văn dài từ nguồn vào slide là SAI — phải rút thành bullet. Giữ guardrail.

> **DỪNG tại đây**: trình bày outline, hỏi người dùng _"Chốt outline này để mình dựng PowerPoint, hay sửa slide nào?"_. Chỉ sang Bước B khi người dùng xác nhận.

### BƯỚC B — Tạo slide trên Canva (qua Canva AI Connector / MCP) sau khi chốt

Sau khi outline được chốt, tạo bản trình chiếu **trực tiếp trên Canva** (tài khoản Canva Pro) thông qua **Canva AI Connector (MCP server)** đã kết nối với Claude.

**Điều kiện tiên quyết (chỉ làm 1 lần — xem hướng dẫn cài đặt ở §Cài đặt Canva MCP bên dưới):**

- Đã chạy `claude mcp add --transport http canva https://mcp.canva.com/mcp` và đã đăng nhập Canva (OAuth) thành công.
- Tài khoản **Canva Pro** (AI Connector + autofill yêu cầu gói trả phí).

**Cách tạo slide:**

- Gọi tool của Canva MCP để **tạo một design dạng Presentation**, mỗi `---` trong outline = 1 slide; tiêu đề `#` = title, bullet = nội dung. **Speaker note (🗣)** đưa vào ghi chú slide, KHÔNG in lên mặt slide; **🎨 Visual** dùng làm chỉ dẫn chọn ảnh/bố cục.
- **Bám bảng màu brand**: nền trắng, tiêu đề chữ nâu đậm `#5f2100`, điểm nhấn hồng `#fd97bd` / cam đào `#f5a071`. Nếu workspace/brand có **Brand Kit** hoặc **template Canva** riêng → ưu tiên dùng (xem `references/sample-slides`).
- Giữ nguyên câu chữ đã chốt ở outline — Bước B chỉ "đổ" lên Canva, không viết lại nội dung.
- Sau khi tạo xong: trả về **link design Canva** cho người dùng chỉnh tay; nếu cần, dùng tool export của Canva MCP để xuất **PDF/PNG** lưu vào `output/slides/`.

> Nếu Canva MCP **chưa kết nối được** (chưa cài / chưa đăng nhập / không có Canva Pro): fallback sang dựng `output/slides/<slug>.pptx` bằng `python-pptx` (giữ nguyên bảng màu brand) và báo người dùng lý do.

## Cài đặt Canva MCP (làm 1 lần)

> Có **2 loại "Canva MCP"** — chọn đúng loại:
>
> | Loại | Lệnh / URL | Dùng để |
> |---|---|---|
> | ✅ **Canva AI Connector** (loại cần ở đây) | `https://mcp.canva.com/mcp` (remote, cần OAuth + Canva Pro) | **Tạo & sửa design/slide**, autofill template, export PDF/PNG |
> | ❌ Canva **Dev** MCP | `npx -y @canva/cli@latest mcp` | Chỉ hỗ trợ **lập trình app Canva** — KHÔNG tạo được slide |

**Kết nối AI Connector với Claude Code:**

1. Bật quyền AI Connector trong Canva (Settings → AI Connector / MCP) với tài khoản **Canva Pro**.
2. Chạy: `claude mcp add --transport http canva https://mcp.canva.com/mcp`
3. Lần đầu gọi tool Canva, Claude sẽ mở trình duyệt để **đăng nhập & cấp quyền (OAuth)** → đợi thông báo "authorization successful".
4. Kiểm tra: `claude mcp list` thấy `canva` ở trạng thái connected.

## Output

- `output/slides/<slug>.md` (Bước A — outline để chốt).
- **Design Canva** (link, tạo ở Bước B) + (tùy chọn) `output/slides/<slug>.pdf` / `.png` export về. Chỉ tạo `.pptx` khi fallback.

## Methodology

> TODO: Người dùng bổ sung chuẩn slide riêng nếu cần (template .pptx mẫu, tỉ lệ 16:9, số slide trần theo loại trình bày, quy tắc đặt logo/nhân vật brand trên từng slide, có/không trang cảm ơn...).
