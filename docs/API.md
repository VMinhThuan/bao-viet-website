# REST API v1

Tiền tố `/api/v1`. Phản hồi thành công có success, message, data và meta. Lỗi có success=false, code và message. Mã 400 cho dữ liệu sai, 401 cho phiên hết hạn, 403 cho thiếu quyền hoặc sai nguồn, 404 khi không tìm thấy, 409 khi trùng hoặc đang sử dụng, 429 khi vượt giới hạn. Mọi thao tác ghi cần Origin trùng CLIENT_URL và header X-BV bằng 1. Dùng JSON trừ tải ảnh.

| Đường dẫn | Phương thức và dữ liệu |
| --- | --- |
| /auth/login | POST email, password. Trả cookie bv |
| /auth/me | GET hồ sơ phiên |
| /auth/change-password | POST old, password. Hủy các phiên |
| /auth/logout | POST đăng xuất mọi phiên của tài khoản |
| /public/home | GET nội dung đã đăng theo loại |
| /public/settings | GET thông tin liên hệ |
| /public/{kind} và /public/{kind}/{slug} | GET danh sách hoặc chi tiết |
| /public/leads | POST fullName, phone, serviceId, locationId, consentAccepted=true. Tùy chọn landingPage, utmSource, utmMedium, utmCampaign và website rỗng |
| /admin/dashboard | GET số liệu và nhóm theo ngày, dịch vụ, địa bàn và trạng thái |
| /admin/{kind} | GET danh sách, POST tạo mục |
| /admin/{kind}/{id} | GET, PATCH hoặc DELETE theo quyền |
| /admin/leads/{id} | PATCH status và internalNotes |
| /admin/leads/{id}/retry | POST gửi lại thông báo |
| /admin/media | POST multipart trường image. PNG, JPEG hoặc WebP tối đa 4 MiB |

Các loại nội dung gồm services, prices, categories, posts, locations, testimonials, faqs, banners, blocks, pages, settings và media. Thư viện media chỉ quản trị. Settings chỉ cập nhật. Leads chỉ tạo qua biểu mẫu công khai. GET danh sách quản trị hỗ trợ q, page, status, from, to, serviceId và locationId. Ngày dạng YYYY-MM-DD theo giờ Việt Nam. 15 dòng mỗi trang.

Ví dụ tạo bài nháp qua POST /admin/posts

```json
{"title":"Lịch sinh hoạt gia đình","slug":"lich-sinh-hoat","status":"draft","content":"## Buổi sáng\nCác việc cần trao đổi"}
```

Xem các trường cho phép trong content tại backend/src/db.ts. Trạng thái khách gồm NEW, CONTACTED, CONSULTING, COMPLETED và CANCELLED. GET /health nằm ngoài tiền tố API.
