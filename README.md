# Giúp Việc Nhà Bảo Việt

Website tiếng Việt về chăm sóc người cao tuổi tại nhà. Dùng Node.js 22.23 trở lên, npm workspaces và MongoDB. Chạy lệnh từ thư mục gốc.

## Cài đặt cục bộ

```sh
npm ci
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
mkdir -p .data
mongod --bind_ip 127.0.0.1 --port 27428 --dbpath .data --nounixsocket
```

Nếu MongoDB đã chạy, chỉ cần đặt MONGODB_URI phù hợp trong backend/.env. Không khởi động hai lần trên cùng cổng. Trong cửa sổ khác, chạy lần đầu trên cơ sở dữ liệu trống.

```sh
npm run seed
read -r "ADMIN_EMAIL?Email quản trị: "
read -rs "ADMIN_PASSWORD?Mật khẩu: "
export ADMIN_EMAIL ADMIN_PASSWORD
npm run create-admin
unset ADMIN_EMAIL ADMIN_PASSWORD
npm run dev
```

Ví dụ nhập mật khẩu cho zsh. Dùng từ 12 ký tự đến 72 byte. Lệnh tạo quản trị chỉ thêm mới. Không có tài khoản mặc định. Seed dùng upsert theo loại và đường dẫn, không cập nhật nội dung đã tồn tại. Sau khi đổi slug, không chạy lại seed để tránh thêm lại tên cũ.

Xem http://localhost:5173 và http://localhost:5173/admin/login. Dùng đúng origin đã cấu hình để gửi biểu mẫu. Dev dựng cả hai gói rồi theo dõi backend. Khởi động lại dev khi sửa frontend.

## Kiểm tra và triển khai

```sh
npm run typecheck
npm run lint
npm test
npm run build
npx playwright install chromium
npm run qa
npm start
```

QA yêu cầu MongoDB cục bộ ở cổng 27428 và cổng 5279 còn trống. QA tự tạo rồi dọn cơ sở dữ liệu kiểm thử ngẫu nhiên, tắt SMTP. Ảnh được lưu vào docs/qa. Dừng máy chủ cũ trước khi chạy npm start. Khi triển khai phải dùng môi trường riêng và kiểm tra [điều kiện hosting](docs/DEPLOYMENT.md).

## Tài liệu

[Kiến trúc](docs/ARCHITECTURE.md) · [Dữ liệu](docs/DATABASE.md) · [API](docs/API.md) · [Quản trị](docs/ADMIN_GUIDE.md) · [SEO](docs/SEO.md) · [Bảo mật](docs/SECURITY.md) · [Kiểm thử](docs/QA_REPORT.md) · [Bàn giao](HANDOVER_CHECKLIST.md)

## Production trên Vercel

Website dùng [bao-viet-website.vercel.app](https://bao-viet-website.vercel.app), API cùng origin tại /api/v1. Mã nguồn trên [GitHub](https://github.com/VMinhThuan/bao-viet-website). Vercel kết nối nhánh main. Mọi lần push lên main có thể tạo bản production mới. Không gán tên miền của website cũ.

- Node.js 22.x. Root directory là gốc repository, framework Other. Cấu hình vercel.json chạy npm run build và phát tài nguyên tĩnh từ frontend/dist. api/index.js xuất Express để xử lý SSR, API, SEO, ảnh và xác thực. Không chạy npm start trên Vercel.
- Sao chép hai tệp mẫu trong backend và frontend để phát triển. Tệp .env.example ở gốc tổng hợp tên biến cho Vercel. Không đặt biến bí mật trong frontend. NODE_ENV và PORT do nền tảng quản lý.
- Production cần MONGODB_URI từ MongoDB Atlas, MONGODB_DB=baoviet và CLIENT_URL=https://bao-viet-website.vercel.app. Không dùng dấu gạch chéo ở cuối. Nếu không có URI trên Vercel, trang ở chế độ chỉ đọc với danh mục ban đầu, noindex, API ghi và health trả 503. Không cấp dữ liệu production cho các bản preview.
- Ảnh PNG/JPEG/WebP tối đa 4 MiB được mã hóa lại thành WebP và lưu trong MongoDB. Không cần ghi vào filesystem trên Vercel. Sao lưu database bao gồm ảnh.
- SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, SMTP_FROM và LEAD_NOTIFICATION_EMAIL dành cho thông báo. Nếu chưa cấu hình, yêu cầu vẫn lưu và trạng thái thư là disabled.
- Các biến VITE_GA4_ID, VITE_GTM_ID, VITE_GOOGLE_SITE_VERIFICATION và VITE_ADS_CONVERSION là tùy chọn. Cần build lại sau khi đổi.
- Khởi tạo hệ thống mới bằng npm run seed với MongoDB trống. Không tự động seed trong build hay khi khởi động. Tạo quản trị bằng npm run create-admin trong shell tin cậy với MONGODB_URI, MONGODB_DB, CLIENT_URL, ADMIN_EMAIL và ADMIN_PASSWORD trong môi trường, sau đó xóa biến nhạy cảm khỏi shell.
- Khi dự án được liên kết, kiểm tra bằng vercel project inspect bao-viet-website, vercel ls và vercel logs. Đối chiếu /health, /api/v1/public/settings, /sitemap.xml, /robots.txt, trang chủ và /admin/login. Xem docs/DEPLOYMENT.md để khôi phục.
