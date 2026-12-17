# Vercel và MongoDB Atlas

Dự án bao-viet-website chạy một Vercel Function Node 22 tại Singapore. React SSR và API dùng chung Express. MongoDB Atlas cấp MONGODB_URI qua integration cho Production. Đọc README để đặt các biến môi trường và tạo quản trị. Không dùng database production để chạy bộ QA tự động.

## Phát hành

1. Chạy npm ci, npm run typecheck, npm run lint, npm test, npm run build, npm run qa và npm audit với Node 22.23.4. Chạy MongoDB local như README trước khi chạy QA.
2. Kiểm tra git diff --cached và đẩy main. Dùng vercel ls, vercel inspect và vercel logs để kiểm tra build và runtime. Khi cần triển khai thủ công từ commit đã kiểm tra, chạy vercel deploy --prod ở thư mục gốc.
3. Xác nhận /health trả 200, phiên đăng nhập có Secure, SameSite và HttpOnly. Kiểm tra form nhận yêu cầu, ảnh, sitemap, đường dẫn chính tắc, 301 và 404. Nếu có lỗi nghiêm trọng, dùng Rollback trong Vercel để đưa bản hoạt động trước trở lại. Không đổi DNS.
4. Theo dõi dung lượng Atlas Free gồm ảnh, quota Vercel và giới hạn tài khoản. Xác nhận giấy phép thương mại và chi phí trước khi vận hành kinh doanh. Chưa tự mua dịch vụ.

## Sao lưu và phục hồi

Tạo tài khoản chỉ đọc phù hợp để sao lưu. Lên lịch chạy lệnh dưới đây từ máy backup có kết nối Atlas. Bật mã hóa lưu trữ, bản sao ngoại vi, giám sát lỗi và chính sách giữ bản sao. Tệp cấu hình MongoDB Database Tools chứa uri, quyền 0600, nằm ngoài kho mã.

```sh
set -eu
umask 077
mongodump --config="${MONGO_CONFIG:?}" --db=baoviet --gzip --archive="${BACKUP_DIR:?}/baoviet-$(date +%Y%m%d-%H%M%S).gz"
```

Dùng mongorestore --config với máy chủ staging riêng, --gzip, --archive và ánh xạ --nsFrom='baoviet.*' --nsTo='restore_test.*'. Đối chiếu số lượng bản ghi, ảnh và trang, vô hiệu hóa phiên cũ. Sao lưu các yêu cầu mới trước khi khôi phục dữ liệu thật. Không ghi đè cơ sở dữ liệu hiện hành khi chưa được duyệt.
