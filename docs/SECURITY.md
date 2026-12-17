# Kiểm tra bảo mật

- [ ] Đặt NODE_ENV=production và CLIENT_URL HTTPS. Kiểm tra cookie HttpOnly, Secure, SameSite Strict, hết hạn 8 giờ, thu hồi khi đổi mật khẩu hoặc đăng xuất.
- [ ] Máy chủ mặc định chỉ nghe loopback. Cấu hình reverse proxy cùng origin, chặn truy cập trực tiếp, kiểm tra việc nhận diện IP thật. Giới hạn dùng bộ đếm MongoDB có TTL theo IP đã băm và từng nhóm thao tác. Vercel dùng một lớp proxy tin cậy. Nếu nhiều khách chung IP proxy, phải cấu hình proxy tin cậy theo hạ tầng trước khi mở bán.
- [ ] Kiểm tra chặn Origin sai và thiếu X-BV. Không mở CORS tùy ý. Thử giới hạn 6 yêu cầu tư vấn và 10 lần đăng nhập mỗi 15 phút trên staging.
- [ ] Tài khoản admin quản lý khách và xóa dữ liệu. Editor không được truy cập API khách hàng, thống kê, cài đặt hoặc xóa. Chỉ cấp tài khoản khi cần. Rà soát log quản trị và thời hạn lưu trữ.
- [ ] Kiểm tra giới hạn ảnh và kiểu MIME thực tế. Dùng MongoDB có xác thực và TLS, phân quyền từng database, không dùng cấu hình phát triển cho production.
- [ ] Rà soát CSP cho từng dịch vụ đo lường đã duyệt. Kiểm thử email lỗi và gửi lại với SMTP thử nghiệm, không ghi nội dung khách hàng vào log.
- [ ] Kiểm tra phụ thuộc, thử phục hồi bản sao lưu, xác nhận quy trình xóa dữ liệu và chính sách bảo mật với doanh nghiệp.
