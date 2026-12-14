# LOGO2 — VESILA Brand Assets

Bộ tài nguyên được cắt/tách từ ảnh LOGO2 do người dùng cung cấp. Các file PNG/WebP giữ nguyên hình quyển sách mở, chuyển sắc xanh–cyan và wordmark VESILA.

## File nên dùng
- `logo-horizontal-compact.webp`: logo navbar nền sáng.
- `logo-horizontal-compact-dark.webp`: logo navbar trên nền tối.
- `logo-stacked.png`: logo đầy đủ kèm tagline, nền trong suốt.
- `logo-stacked-dark.png`: bản chữ trắng cho nền tối.
- `logo-symbol.png`: biểu tượng quyển sách, nền trong suốt.
- `app-icon-1024.png`: app/PWA icon nền navy.
- `app-icon-blue-1024.png`: app icon nền cobalt, biểu tượng trắng.
- `favicon.ico` hoặc `favicon-32.png`: favicon trình duyệt.

## HTML nhanh
```html
<link rel="icon" href="/assets/favicon.ico">
<img src="/assets/logo-horizontal-compact.webp" alt="VESILA" width="220">
```

## Lưu ý kỹ thuật
Ảnh gốc là raster 2048×1138, vì vậy các tài nguyên được cung cấp dưới dạng PNG/WebP độ phân giải cao. Chưa có file SVG vector gốc; không nên phóng lớn PNG vô hạn. Các bản monochrome được tạo bằng cách giữ alpha của biểu tượng và đổi màu đơn sắc.

## Định hướng dùng cho website học tập
Dùng logo ngang ở navbar, logo xếp dọc ở trang giới thiệu/landing hero, biểu tượng riêng ở avatar hoặc trạng thái loading, app icon cho PWA và favicon. Giữ nền logo trong suốt để có thể đặt trên các nền UI khác nhau.
