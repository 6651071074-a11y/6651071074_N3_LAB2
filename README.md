# TicketVN – Đặt vé sự kiện

**Thư mục nộp:** `6651071074_LAB2`  
**Tên repository đề xuất:** `6651071074-lab2-dat-ve-su-kien`

Bài thực hành **Lab 2 – Thiết kế Web**. Website đặt vé sự kiện (âm nhạc, hội thảo, thể thao, triển lãm, ẩm thực, sân khấu).

## Biến thể cá nhân hóa

| Mục | Giá trị |
| --- | --- |
| Chủ đề (D = 7) | Đặt vé sự kiện – dữ liệu tự tạo `src/data/data.json` (25 sự kiện) |
| Bộ tính năng (F = 4) | Kéo-thả sắp xếp (dnd-kit) · CRUD cục bộ hoàn chỉnh · Toast thông báo |
| Màu chủ đạo (C = 1) | Emerald `#059669` |

## Công nghệ

TypeScript (`strict: true`, không dùng `any`) · Vite · React 18 (Hooks) · Tailwind CSS 3 · React Router v6 ·
`useReducer` + Context API · dnd-kit · ESLint · Vitest.

## Chạy dự án

Yêu cầu Node.js **22.22.2 trở lên** (phù hợp phiên bản jsdom trong lockfile).

```bash
npm install
npm run dev        # chạy môi trường phát triển
npm run build      # kiểm tra kiểu + build production
npm run preview    # xem bản build
```

## Kiểm tra chất lượng

```bash
npx tsc --noEmit   # 0 lỗi
npx eslint .       # 0 lỗi, 0 cảnh báo
npm run test       # Vitest
```

## Tính năng

- **Danh sách** (`/`): lưới thẻ sự kiện responsive (1 cột < 640px · 2 cột 640–1024px · 3 cột > 1024px).
- **Chi tiết** (`/item/:id`): thông tin sự kiện, chọn số lượng, nhập email và đặt vé (trừ số vé còn lại).
- **CRUD cục bộ**: thêm, sửa (form có validate), xóa (có hộp thoại xác nhận), khôi phục dữ liệu mẫu; dữ liệu lưu `localStorage`.
- **Kéo-thả**: sắp xếp lại thứ tự sự kiện bằng chuột, cảm ứng hoặc bàn phím (Space + phím mũi tên); thứ tự được lưu lại.
- **Toast**: thông báo thành công / lỗi / thông tin cho mọi thao tác.
- **Accessibility**: `alt` cho mọi ảnh, `aria-label` cho nút icon, modal đóng bằng Esc và bẫy focus, liên kết "bỏ qua điều hướng", tương phản đạt AA.

## Triển khai

Dự án hiện cấu hình cho Vercel/Netlify bằng `BrowserRouter` và rewrite SPA. Nếu chuyển sang GitHub Pages, cần đổi sang `HashRouter` và cấu hình `base` đúng đường dẫn repository.

- **Vercel**: import repository, framework preset *Vite*; `vercel.json` đã cấu hình rewrite cho SPA.
- **Netlify**: build command `npm run build`, publish directory `dist`; `public/_redirects` đã cấu hình sẵn.
