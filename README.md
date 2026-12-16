# Duy Hoàng — Bio cá nhân

Trang bio cá nhân một trang bằng tiếng Việt, phong cách tối hiện đại với chiều sâu 3D/parallax; tương thích thiết bị di động và máy tính.

## Tính năng

- Giới thiệu, kỹ năng, dự án nổi bật và liên hệ.
- Hiệu ứng 3D theo vị trí con trỏ; tôn trọng `prefers-reduced-motion`.
- Navigation responsive, liên kết email/mạng xã hội và dự án mẫu.
- Website tĩnh, không yêu cầu backend hoặc cơ sở dữ liệu.

## Chạy thử

Mở `index.html` trong trình duyệt hoặc chạy một HTTP server tĩnh:

```bash
python3 -m http.server 8000
```

## GitHub Pages

Workflow tại `.github/workflows/pages.yml` triển khai nội dung thư mục gốc khi có commit lên `main` hoặc `master`. Sau khi workflow thành công, trang thường có URL `https://duyqa04122009-debug.github.io/bio/`.

## Cá nhân hóa

Trước khi chia sẻ, hãy thay email `hello@example.com`, các URL mạng xã hội/dự án mẫu, mô tả, kỹ năng, số liệu và nội dung portfolio trong `index.html`. Nội dung dự án hiện chỉ là dữ liệu minh họa, không phải thông tin xác nhận về chủ repository.

### Đổi liên kết/email trên GitHub

Mở `profile.js` trong repository và nhấn biểu tượng **Edit**. Sửa `email` và các URL trong `socials` (LinkedIn, Instagram, GitHub), sau đó nhấn **Commit changes**. Các URL được dùng tự động ở phần liên hệ; không cần tìm sửa nhiều chỗ trong HTML.

### Hiệu ứng 3D

Quả cầu kim loại/iridescent được dựng bằng Three.js/WebGL với texture hạt khoáng tạo ngay trong trình duyệt, ánh sáng nhiều màu, vòng quỹ đạo và parallax chuột. Three.js tải từ CDN; nếu WebGL/CDN không dùng được, quả cầu CSS dự phòng vẫn hiển thị. Chuyển động tôn trọng `prefers-reduced-motion`.
