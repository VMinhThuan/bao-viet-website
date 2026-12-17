# Kiểm tra SEO trước khi mở website

| Nhu cầu tìm kiếm | Trang |
| --- | --- |
| Chăm sóc người cao tuổi tại nhà | / |
| Thuê người chăm sóc cha mẹ | /dich-vu |
| Người chăm sóc ở lại, chăm sóc ban ngày | Hai trang chi tiết dịch vụ |
| Giá thuê người chăm sóc | /bang-gia |
| Thuê người chăm sóc tại TP.HCM | /khu-vuc/tp-hcm sau khi duyệt phạm vi |
| Kinh nghiệm chọn người | /kien-thuc và bài viết được duyệt |

- [ ] Đặt CLIENT_URL đúng tên miền HTTPS. Kiểm tra H1, title, description, canonical, OG và Twitter bằng HTML gốc.
- [ ] Xác nhận nội dung từng khu vực, số điện thoại, hình ảnh và điều kiện đổi người. Chỉ bỏ noindex khi có thông tin địa phương đủ cụ thể. Tránh lập chỉ mục chuyên mục trống khi ra mắt.
- [ ] Kiểm tra Organization, BreadcrumbList, Service, Article, FAQPage và trạng thái 404. Đối chiếu sitemap với canonical, kiểm tra redirect khi đổi slug.
- [ ] Thêm mã xác minh Google Search Console, dựng lại và gửi sitemap.xml trên tài khoản doanh nghiệp.
- [ ] Chọn một trong GA4 và GTM, GTM được ưu tiên. Khi dùng GTM, thiết lập trình kích hoạt cho click_call, click_zalo, click_consultation và generate_lead. Kiểm tra chuyển đổi Ads trong môi trường thử. Không đưa dữ liệu cá nhân vào URL hay tham số sự kiện.
- [ ] Đo Lighthouse, PageSpeed và dữ liệu người dùng sau khi có hạ tầng thật. Không suy ra INP từ thời gian chặn trong phòng thử.
