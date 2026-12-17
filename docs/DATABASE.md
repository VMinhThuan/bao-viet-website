# Dữ liệu

Xem schema và kiểu dữ liệu tại backend/src/db.ts.

- User lưu email duy nhất, tên, bcrypt, vai trò, trạng thái và lần đăng nhập. Session chỉ lưu SHA-256 của mã ngẫu nhiên, khóa người dùng và thời hạn TTL.
- Lead lưu tên, điện thoại, ID khu vực và dịch vụ, trạng thái, ghi chú, nguồn, UTM, trang đích, phiên bản chính sách, thời điểm đồng ý và kết quả thông báo. Có chỉ mục điện thoại, thời gian, trạng thái, khu vực và dịch vụ.
- Content gom các loại nội dung theo kind. Mỗi cặp kind và slug là duy nhất. Chỉ có một giá đã đăng cho mỗi dịch vụ. publishedAt ghi lần đăng đầu. previous lưu các đường dẫn cũ. serviceId, categoryId và referenceId là chuỗi ObjectId. API kiểm tra tham chiếu khi ghi. settings/site là bản ghi cấu hình chung.
- Bài, dịch vụ, giá, câu hỏi, khu vực, đánh giá và ảnh bìa dùng draft hoặc published. Đánh giá còn cần consentConfirmed. Thư viện media lưu tên hiển thị, kích thước, đường dẫn WebP và mã tệp. Dữ liệu ảnh nằm trong imageData, mặc định loại khỏi kết quả truy vấn.
- Sao lưu MongoDB bao gồm cả ảnh. Kiểm tra chỉ mục sau mỗi lần nâng phiên bản.
