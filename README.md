# Duy Hoàng — Moonlight Pastel BIO

Trang BIO cá nhân dạng static website, thiết kế Ultra Glassmorphism với avatar 3D, particle background, social links, gallery tương tác, music visualizer, QR profile và Easter Egg.

## Chạy thử

Mở `index.html` hoặc chạy server tĩnh:

```bash
python3 -m http.server 8000
```

## Cá nhân hóa

Chỉnh `profile.js` để thay:
- Tên, username, lời giới thiệu và avatar.
- Nhạc nền: đặt file nhạc bạn có quyền sử dụng tại `public/music.mp3`, sau đó kiểm tra `music` và `musicTitle` trong `profile.js`.
- TikTok: điền đường dẫn hồ sơ thật vào `socials.tiktok` trong `profile.js`.
- Link mạng xã hội (để trống link nào thì link đó tự ẩn).
- Email liên hệ.

Chỉ có GitHub được điền sẵn vì đây là liên kết repository đã biết. Hãy thêm các liên kết cá nhân còn lại trước khi chia sẻ.

## Tính năng

- Giao diện kính mờ, responsive và hỗ trợ prefers-reduced-motion.
- Avatar có hiệu ứng 3D, Three.js crystal scene và particle background.
- Social cards tự sinh từ các link trong profile.js.
- Gallery 3D có modal xem chi tiết.
- Music player: một bài nhạc do chủ website thêm tại `public/music.mp3`; khách truy cập chỉ có Play/Pause, không thể đổi bài. Không tự phát khi chưa có thao tác của khách.
- Sound effects tùy chọn, mặc định tắt.
- QR code được tạo từ URL hiện tại và có thể tải PNG.
- Easter Egg mở bằng cách nhấn biểu tượng ngôi sao bí mật 5 lần.
- Sao chép và chia sẻ liên kết BIO.

## Lưu ý

Three.js và QRCode.js được tải từ CDN nên cần Internet để dùng các phần tương ứng. Các tính năng còn lại chạy trực tiếp trên trình duyệt. Visitor counter hoặc thống kê click thật cần backend, không giả lập số liệu.

## GitHub Pages

Repository có workflow triển khai Pages. Sau khi commit lên nhánh chính, kiểm tra tab Actions và Settings → Pages. GitHub Pages có thể mất vài phút để cập nhật. Xem [hướng dẫn GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site).
