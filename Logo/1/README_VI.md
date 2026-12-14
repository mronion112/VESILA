# VESILA — Brand asset pack

Bộ tài nguyên được tách từ ảnh logo raster bạn cung cấp. Các ảnh PNG giữ nền trong suốt ở những phiên bản logo; các bản WebP dùng cho website để giảm dung lượng.

## Dùng nhanh

- `logo-horizontal-compact.webp`: logo ngang gọn, phù hợp thanh điều hướng (không có tagline).
- `logo-horizontal.webp` / `logo-horizontal-dark.webp`: logo ngang đầy đủ, có tagline; dùng trên nền sáng / nền tối.
- `logo-stacked.png` / `logo-stacked-dark.png`: logo xếp dọc đầy đủ; phù hợp trang giới thiệu hoặc hero.
- `logo-symbol.png`: chỉ biểu tượng cánh–giọt nước; dùng làm dấu nhận diện nhỏ.
- `app-icon-1024.png`: biểu tượng app trên nền navy bo góc.
- `favicon.ico` hoặc `favicon-32.png`: favicon trình duyệt.
- `logo-symbol-white.png`: biểu tượng trắng cho nền tối; `logo-symbol-navy.png`: biểu tượng navy cho nền sáng.

## Ví dụ HTML

```html
<!-- Navbar -->
<a href="/" class="brand">
  <img src="/assets/logo-horizontal-compact.webp"
       alt="VESILA — Virtual Enterprise Simulation Lab"
       width="220" height="auto">
</a>

<!-- Favicon -->
<link rel="icon" href="/assets/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32.png">

<!-- Hero / landing page -->
<img src="/assets/logo-stacked.png"
     alt="VESILA — Virtual Enterprise Simulation Lab"
     class="hero-logo">
```

## Gợi ý CSS

```css
.brand img {
  display: block;
  width: 220px;
  max-width: 100%;
  height: auto;
}

.hero-logo {
  display: block;
  width: min(340px, 72vw);
  height: auto;
  margin-inline: auto;
}

@media (prefers-color-scheme: dark) {
  .brand img { content: url("/assets/logo-horizontal-compact-dark.webp"); }
}
```

## Lưu ý kỹ thuật

- PNG là lựa chọn an toàn khi cần nền trong suốt và giữ chất lượng; WebP phù hợp hiển thị trên web để tối ưu dung lượng.
- Ảnh gốc hiện là raster 1152×864, không phải file vector. Vì vậy bộ này không giả mạo SVG vector; các bản `@2x` là ảnh raster được nội suy để dùng ở kích thước hiển thị vừa phải.
- Khi có file thiết kế gốc SVG/AI/Figma, nên thay asset raster bằng vector để logo sắc nét tuyệt đối ở mọi kích thước.
- Các kích thước favicon đã được tạo sẵn: 16, 32, 48, 64, 180, 192 và 512 px.
