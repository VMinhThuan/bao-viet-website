# Báo cáo QA — Bao Viet Website (17/12/2026)

## 1. Tổng hợp kết quả kiểm thử

| Hạng mục | Trước | Sau | Trạng thái |
| --- | --- | --- | --- |
| `npm run typecheck` (`tsc -p frontend && tsc -p backend --noEmit`) | PASS | PASS | **PASS** |
| `npm run lint` (`eslint frontend/src backend/src`) | PASS | PASS | **PASS** |
| `npm test` (`backend/tests/*.ts`) | 10/10 PASS | 10/10 PASS | **PASS** |
| `npm run build` (Vite client + SSR + `tsc -p backend`) | PASS | PASS | **PASS** |
| `node tests/audit.mjs integration` | FAIL (dòng 54: `PATCH /api/v1/admin/pages/:id` trả về `200` thay vì `409`) | PASS | **PASS** |
| `npm run qa` (154 tổ hợp trang/chiều rộng + E2E + 16 màn hình admin 360px) | Chưa chạy lại sau sửa CSS | PASS (`154 page widths + API & E2E`) | **PASS** |
| Chụp & kiểm tra trực quan 390px, 768px, 1440px, 1920px (`tests/audit.mjs screens`) | 69 mục cảnh báo ở `DESIGN_CHECK.md` | 0 lỗi tràn ngang (`overflow: 0`), 0 ảnh lỗi (`broken: 0`), Hero khớp đúng fold ở cả 4 kích thước (`778px`, `1024px`, `900px`, `1080px`) | **PASS** |
| Kiểm tra SSR bằng `curl` (`/`, dịch vụ, bảng giá, khu vực, `robots.txt`, `sitemap.xml`) | Đạt cơ bản | HTML đầy đủ `<h1>`, `<title>`, `meta description`, `canonical`, `JSON-LD`, 16 URL trong sitemap | **PASS** |
| Email SMTP thực tế (`SMTP_HOST`), Google Analytics/GTM/Ads | Chưa cấu hình | Chưa có thông số SMTP/GA4/GTM thật | **NOT TESTED** |
| Thử nghiệm trên Safari/Firefox thật & kiểm toán bảo mật độc lập | Chưa thực hiện | Chưa thực hiện | **NOT TESTED** |

## 2. Phân loại & xử lý 69 mục trong `docs/DESIGN_CHECK.md`

### Lỗi thực tế đã sửa (Critical / High / Medium)
1. **High — Hero không khớp fold & ảnh tràn ra ngoài container (`hero-fill`, `flush`, `container-edges` #25/#26, `row-lines` #30, `hero-fold` #64/#65, `fold-cut` #32)**:
   - *Nguyên nhân*: `.photo` dùng `position: absolute; right: 0` tràn ra mép phải 1440px và `.hero .wrap` chỉ cao 588px nên 188px của `#dich-vu` lộ trên màn hình đầu tiên.
   - *Khắc phục*: Chuyển `.hero .wrap` sang CSS Grid 2 cột (`46fr 54fr`) nằm gọn trong `.wrap` với `min-height: calc(100svh - 124px)` (desktop), `100svh - 112px` (tablet), `100svh - 134px` (mobile). Kết quả đo thực tế: bottom của `.hero` đạt `900px` tại `1440×900`, `1080px` tại `1920×1080`, `1024px` tại `768×1024`, `778px` tại `390×844` (vừa khít trên thanh hành động 66px).
2. **High — Trang hệ thống có thể bị chuyển về `draft` hoặc xóa qua Admin API**:
   - *Nguyên nhân*: `backend/src/api.ts` chưa chặn `PATCH` đổi `status`/`slug` hoặc `DELETE` đối với 7 trang lõi (`dich-vu`, `bang-gia`, `khu-vuc`, `kien-thuc`, `gioi-thieu`, `lien-he`, `chinh-sach-bao-mat`).
   - *Khắc phục*: Bổ sung kiểm tra `corePages` trả về `409 Conflict` khi cố xóa hoặc ẩn trang hệ thống.
3. **Medium — Menu điều hướng bị xuống dòng ở màn hình laptop (`nav` #3) & thứ tự DOM nút hamburger**:
   - *Khắc phục*: Đưa `.hamb` ra trước `<nav>` trong `Public.tsx`, bổ sung breakpoint `1101px–1220px` thu gọn khoảng cách và cỡ chữ nav, đồng thời xử lý `Escape` / `onBlur` trả focus về `.hamb`.
4. **Medium — Lệch đỉnh cột FAQ (`top-stagger` #10), chưa đồng nhất nút Zalo (`button-styles`) & thiếu trạng thái `role="status"` trên form (`form-fields`)**:
   - *Khắc phục*: Thêm `.faq-layout { align-items: start }`, chuyển liên kết Zalo thành `.btn.outlineBtn`, thêm `<span className="sr-only" role="status">` thông báo trạng thái gửi/lỗi mà không trùng lặp thông báo lỗi từng trường.
5. **Medium — Chưa tự động chọn dịch vụ khi bấm "Nhận tư vấn chi phí" từ bảng giá & hiệu ứng `focus-visible` bị trễ**:
   - *Khắc phục*: Truyền `selection` từ `.pricing` xuống `Consult` để tự điền `serviceId`, đặt `:focus-visible { transition: none }` và `tabIndex={-1}` cho `<main id="main">`.
6. **Low — Cảnh báo Mongoose deprecated `{ new: true }` trong `backend/src/seed.ts`**:
   - *Khắc phục*: Đổi sang `{ upsert: true, returnDocument: "after" }`.

### Tiêu chí kiểm thử của công cụ ngoài không phù hợp với đặc thù dự án (không sửa code để ép PASS)
- **`SR-1`, `SR-2`, `SR-4`, `SR-5`, `section-tile`, `screen-short`, `screen-height`, `neighbour`, `one-screen`, `one-heading`** (~36 mục): Bộ kiểm tra giả định mọi section sau hero phải cao đúng `100vh` (900px) hoặc `200vh` như landing page trình chiếu từng màn hình. Website dịch vụ chăm sóc tại nhà ưu tiên chiều cao tự nhiên theo nội dung thực tế để người dùng đọc liên mạch, tránh khoảng trắng thừa.
- **`phone-number`** (#12): Công cụ coi số điện thoại thật là rủi ro; dự án bắt buộc hiển thị hotline thật `0981 936 948` để khách hàng gọi trực tiếp.
- **`split-pair`** (#31), **`no-visual`** (#4–#6), **`cta`** (#8), **`hero-enter`** (#15), **`moment-none`** (#16): Áp đặt mẫu landing page riêng của bộ kiểm tra (luôn đặt ảnh bên phải, bắt buộc animation đầu trang, đặt nút ở section cuối trước footer). Trên thực tế, phần `Vì sao chọn Bảo Việt` đặt ảnh bên trái để tạo nhịp thị giác đối xứng với Hero, và ngay sau phần Kiến thức/FAQ là khối form `#tu-van` toàn chiều rộng.
- **`skip-link`** (cảnh báo): Công cụ không nhận diện nhãn tiếng Việt `"Đến nội dung chính"`, dù đây chính là liên kết skip-link ở vị trí Tab đầu tiên dẫn thẳng tới `#main`.
- **`DIV.scrolltable` clipped trên 390px/768px**: Bảng dữ liệu Admin cố ý dùng `overflow: auto` trong `.scrolltable` để cuộn ngang trong vùng bảng mà không gây tràn ngang toàn trang (`scrollWidth - innerWidth === 0`).

## 3. Kiểm tra bảo mật & dữ liệu khách hàng
- **CSRF & Origin**: Mọi request `POST`/`PATCH`/`DELETE` tới `/api/v1/*` bắt buộc khớp `Origin` (`CLIENT_URL` hoặc `https://${VERCEL_URL}`) và header `X-BV: 1`.
- **Phiên & mật khẩu**: Cookie `bv` đặt `httpOnly`, `sameSite: "strict"`, `secure` ở production; session lưu SHA-256 hash trong MongoDB có TTL; đổi mật khẩu thu hồi toàn bộ phiên.
- **Phân quyền & lộ lọt dữ liệu**: Role `editor` bị chặn `403` ở `leads`, `dashboard`, `settings` và mọi thao tác `DELETE`. HTML SSR và API public không chứa `Lead`, `User`, `Session`, `passwordHash` hay testimonial chưa `consentConfirmed: true`.
- **Tải ảnh**: Kiểm tra MIME, xác thực định dạng thực bằng `sharp().metadata()`, chuyển sang WebP và xoay ảnh (xóa EXIF), giới hạn 4MB.
- **Rate limit**: Lưu trong MongoDB (`LimitBucket`) cho `/auth/login` (10/15p), `/public/leads` (6/15p), `/auth/change-password` (6/15p).
