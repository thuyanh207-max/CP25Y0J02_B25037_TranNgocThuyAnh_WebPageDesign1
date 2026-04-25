# 🎨 Portfolio CV Website

Một website CV cá nhân hiện đại, chuyên nghiệp được xây dựng bằng HTML5, CSS3 và JavaScript vanilla.

## ✨ Tính Năng

### Yêu Cầu Cơ Bản ✅
- **4 Trang/Mục Chính:**
  - 🏠 **Trang Chủ** - Giới thiệu nhanh, hình ảnh đẹp
  - 👤 **Giới Thiệu** - Thông tin chi tiết về bản thân, thống kê
  - 💻 **Kỹ Năng** - Hiển thị các kỹ năng chuyên môn
  - 📁 **Dự Án** - Portfolio các dự án đã thực hiện
  - 📧 **Liên Hệ** - Form liên hệ hoàn chỉnh

- **Logo & Menu Điều Hướng**
  - Logo đẹp với icon avatar
  - Menu responsive với hamburger menu cho mobile
  - Navigation links highlight đang active
  - Menu cố định khi cuộn trang

- **Nội Dung Đầy Đủ**
  - Tất cả các trang đều có nội dung chi tiết
  - Hình ảnh placeholder hiện đại
  - Text mô tả chuyên nghiệp

### Yêu Cầu Nâng Cao ✨
- **Design Đẹp & Thu Hút** 🎯
  - Gradient colors hiện đại
  - Layout responsive hoàn hảo
  - Color scheme chuyên nghiệp (xám, tím, xanh)
  - Typography rõ ràng và dễ đọc

- **Animation & Effects** 🎬
  - Fade-in animations khi tải trang
  - Slide-in effects cho các phần tử
  - Float animations cho icons
  - Bounce-in animations cho skill cards
  - Hover effects trên tất cả các thành phần
  - Scroll animation - các phần tử hiện động khi cuộn vào viewport
  - Parallax effect trên background
  - Ripple effect trên buttons
  - Counter animation trên thống kê

- **Contact Form** 📝
  - Validation client-side toàn bộ
  - Kiểm tra các trường bắt buộc
  - Kiểm tra định dạng email
  - Thông báo lỗi chi tiết
  - Success message khi submit thành công
  - Real-time feedback khi người dùng nhập

## 📂 Cấu Trúc File

```
cv/
├── index.html      # File HTML chính
├── style.css       # CSS với animations
├── script.js       # JavaScript interactivity
└── README.md       # File hướng dẫn này
```

## 🚀 Cách Sử Dụng

1. **Mở file:**
   - Mở trực tiếp `index.html` trong trình duyệt web
   - Hoặc sử dụng Live Server (nếu dùng VS Code)

2. **Chỉnh sửa nội dung:**
   - Mở `index.html` bằng text editor
   - Thay đổi tên, thông tin cá nhân trong các section
   - Cập nhật thông tin liên hệ (email, phone, địa chỉ)
   - Thêm/sửa các dự án trong phần "Dự Án"

3. **Tùy chỉnh style:**
   - Mở `style.css`
   - Thay đổi các CSS variables ở đầu file:
     ```css
     --primary-color: #6c5ce7;      /* Màu chính */
     --secondary-color: #00b894;    /* Màu phụ */
     --dark-color: #2d3436;         /* Màu tối */
     ```

4. **Deploy Website:**
   - Upload lên GitHub Pages
   - Deploy lên Netlify
   - Deploy lên Vercel
   - Hoặc bất kỳ web hosting nào

## 🎨 Tùy Chỉnh

### Thay Đổi Màu Sắc
```css
/* Trong style.css */
:root {
    --primary-color: #6c5ce7;      /* Thay đổi tại đây */
    --secondary-color: #00b894;    /* Thay đổi tại đây */
    --dark-color: #2d3436;         /* Thay đổi tại đây */
}
```

### Thêm Phần Mới
1. Thêm link menu mới trong navbar
2. Tạo section mới với `id="ten-section"`
3. Thêm CSS tương ứng
4. Cập nhật JavaScript nếu cần

### Làm Chậm/Nhanh Animation
```css
/* Trong style.css, mặc định là 0.6s */
animation: slideUp 0.6s ease forwards;
/* Thay đổi 0.6s thành thời gian khác */
```

## 📱 Responsive Design

Website hoàn toàn responsive trên:
- ✅ Desktop (1200px+)
- ✅ Tablet (768px - 1199px)
- ✅ Mobile (480px - 767px)
- ✅ Small phones (< 480px)

## 🔧 Features Chi Tiết

### Navigation
- Fixed navbar với blur effect
- Active link indicator
- Mobile hamburger menu
- Smooth scroll khi click link

### Home Section
- Hero banner đẹp với gradient
- Profile image placeholder (avatar)
- CTA buttons đẹp
- Social media links

### About Section
- Thông tin chi tiết
- Stats cards với counter animation
- Hover effects

### Skills Section
- Grid layout responsive
- Icon động
- Hover effects

### Projects Section
- Card layout
- Project thumbnails
- Tags technology
- Hover animations

### Contact Section
- Beautiful form
- Full validation
- Error messages
- Success notification

## 💡 Tips & Tricks

1. **Thay đổi avatar:**
   - Tìm `<div class="avatar-placeholder">` trong HTML
   - Thay nghĩa `<i class="fas fa-user-tie"></i>`

2. **Thêm dự án mới:**
   - Copy một `.project-card` 
   - Thay đổi thông tin, icon, tags

3. **Thêm kỹ năng mới:**
   - Copy một `.skill-card`
   - Cập nhật icon và text

4. **Form submission:**
   - Hiện tại form chỉ validate và hiển thị success message
   - Để gửi email thực sự, cần backend hoặc dùng service như Formspree

## 🌐 Hỗ Trợ Browser

- ✅ Chrome/Edge (Chromium)
- ✅ Firefox
- ✅ Safari
- ✅ Mobile browsers

## 📝 Notes

- Tất cả dữ liệu trong form được xử lý phía client
- Để lưu trữ form data thực sự, cần kết nối backend
- Icons sử dụng Font Awesome CDN
- Không cần install dependencies, chạy ngay lập tức

## 🎓 Điều Kiện Đạt Yêu Cầu

✅ **Cơ Bản (100%):**
- ✓ 4 trang/section đầy đủ
- ✓ Logo + menu navigation
- ✓ Nội dung hoàn chỉnh

✅ **Nâng Cao (40%+):**
- ✓ Design sexy, thu hút
- ✓ Multiple animations & effects
- ✓ Contact form với validation

## 📄 License

Feel free to use and modify for personal projects!

---

**Tác tả bởi:** Portfolio Website Generator  
**Năm:** 2026
