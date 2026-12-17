# Kiểm thử ngày 17/12/2026

| Hạng mục | Kết quả |
| --- | --- |
| npm run typecheck | Đạt cho frontend và backend |
| npm run lint | Đạt theo eslint.config.js |
| npm test | 10 đạt, 0 lỗi |
| npm run build | Đạt. Vite loại bỏ một số chú thích tối ưu hóa trong Zod |
| npm run qa | Đạt 154 tổ hợp trang và chiều rộng, luồng khách hàng và quản trị |
| Quản trị di động | 16 mục ở 360 px không tràn ngang |

Playwright Chromium chạy 22 trang có sẵn ở 360, 375, 390, 768, 1024, 1440 và 1920 px. Kiểm tra HTTP 200, HTML có H1, JSON-LD, canonical, Open Graph và mô tả, kích thước tài liệu và ảnh tải được. Các ảnh chụp chọn lọc trong [qa](qa) gồm trang chủ, dịch vụ, liên hệ, bảng giá và dashboard với dữ liệu kiểm thử. Chưa kiểm tra trực quan từng màn hình trên thiết bị thật.

Luồng thử bao gồm mở menu di động và chọn địa bàn, FAQ, trang dịch vụ, lỗi biểu mẫu, tạo yêu cầu, đăng nhập, xem và cập nhật khách hàng, lọc trạng thái, đổi giá và đối chiếu HTML, tạo bài nháp, xuất bản, kiểm tra sitemap, đổi slug, kiểm tra 301, xóa và kiểm tra 404. Có kiểm tra chặn truy cập, Origin sai, tệp giả ảnh, giới hạn gửi và thu hồi phiên. DB baoviet_test ngẫu nhiên được dọn sau mỗi lần chạy. Không gửi email thật.

Đã sửa lỗi giá không xuất hiện trong SSR do kiểu ObjectId. Đã tăng tương phản thân bài, điều chỉnh vùng chạm và tách mã Markdown ra khỏi trang chủ. Gói client chính 413,84 kB, gzip 131,79 kB. Ảnh bìa WebP khoảng 68 và 188 KiB. Chưa đo Lighthouse, PageSpeed, LCP, INP, CLS trên môi trường thật.

## Giới hạn bàn giao

- Chưa thử tài khoản SMTP, lỗi gửi thật, mã đo lường, Ads, môi trường AZDIGI, SSL, DNS hay khôi phục sao lưu. Chưa kiểm toán bảo mật độc lập, tải đồng thời hoặc thử Safari và Firefox.
- Nội dung dùng Markdown có xem trước. Một số nhãn, liên kết chính và cấu trúc trang nằm trong React. Tìm kiếm và phân trang danh sách bài công khai chạy trong trình duyệt. Chưa có bộ bài do khách hàng duyệt.
- Hồ sơ nhân sự, giá, thông tin địa phương và chính sách cần doanh nghiệp kiểm tra. Xem HANDOVER_CHECKLIST.md.


## Kiểm tra thiết kế bổ sung

GATE: FAIL 69 (round 2 of 3)

Có 12 cảnh báo. Không miễn trừ mục nào. Xem [chi tiết](DESIGN_CHECK.md). Bộ kiểm tra dành cho trang dịch vụ theo mẫu mỗi phần chiếm trọn một màn hình, không dùng số điện thoại thật và có hiệu ứng theo cuộn. Thiết kế ưu tiên yêu cầu cụ thể của dự án về chiều cao nội dung, tiêu đề, hotline thật, thanh liên hệ, bố cục ảnh chia đôi và chuyển động nhẹ. Một số nội dung có thể bắt đầu hoặc kết thúc giữa màn hình và cần cuộn. Chưa đạt toàn bộ quy tắc của bộ kiểm tra này. Cần kiểm tra thêm điều hướng bằng bàn phím tại các nút tư vấn trước khi ra mắt.
