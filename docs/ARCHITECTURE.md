# Kiến trúc

Vite dựng frontend/dist cho trình duyệt và frontend/ssr/render.js cho máy chủ. Express đọc manifest, lấy nội dung đã xuất bản từ MongoDB và dựng React qua StaticRouter. ID được chuyển về chuỗi trước khi so khớp dịch vụ và giá. BrowserRouter nhận cùng dữ liệu để hydrate. Điều hướng bằng liên kết HTML, mỗi URL có thể truy cập trực tiếp. Trang có nội dung Markdown mới tải bộ hiển thị bài viết. Trang quản trị nạp riêng TanStack Query và Recharts.

Backend và frontend dùng cùng origin. Mỗi lần tải trang truy vấn lại nội dung đã xuất bản. Không có cache nội dung phải xóa sau khi lưu. Bộ dữ liệu công khai hiện được chuyển toàn bộ cho trình duyệt. Khi kho bài tăng cần tách truy vấn chi tiết, phân trang API công khai và đặt ngân sách kích thước HTML. Quản trị phân trang tại máy chủ.

Màu và kích thước nằm ở frontend/src/style.css. Be Vietnam Pro hỗ trợ tiếng Việt, Lora nghiêng dùng cho dòng nhấn. Ảnh WebP tại frontend/public/images, biểu tượng đề xuất tại frontend/public/icon.svg. Ảnh tải lên được lưu dưới dạng nhị phân trong MongoDB.
