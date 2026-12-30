# AI Usage Log (AI_LOG.md)

Nhật ký khai báo sử dụng AI theo quy định của đồ án MEX1 (Mini LMS Dashboard v1.2).

## MEX1.10 – Cấu trúc project & routing skeleton
- Công cụ: Antigravity
- Prompt chính: "đây là file đề tổng, bạn hãy làm bài MEX1.10 vào folder MEX 1.10 này đi" (kèm file đề `MEX1. Module Project: Mini LMS Dashboard v1.2`)
- Giữ lại:
  - Cấu hình Vite + React + TypeScript sạch (`package.json`, `tsconfig*.json`, `vite.config.ts`, `eslint.config.js`, `index.html`)
  - Cấu trúc thư mục chuẩn (`components/`, `contexts/`, `features/`, `layouts/`, `pages/`, `routes/`, `store/`, `styles/`, `types/`)
  - `src/components/Header.tsx`, `src/components/Sidebar.tsx`
  - `src/layouts/MainLayout.tsx`, `src/layouts/DashboardLayout.tsx` (dùng `<Outlet />`)
  - `src/routes/AppRoutes.tsx`, `src/App.tsx`, `src/main.tsx`
  - 9 trang placeholder trong `src/pages/` (`HomePage`, `CoursesPage`, `CourseDetailPage`, `FavoritesPage`, `LoginPage`, `DashboardPage`, `MyCoursesPage`, `SettingsPage`, `NotFoundPage`)
  - `src/styles/global.css` (CSS tối giản, responsive cho mobile & desktop)
- Đã sửa/bỏ:
  - Không cài thêm thư viện ngoài yêu cầu của MEX1.10 (chỉ cài `react`, `react-dom`, `react-router-dom`)
  - Bổ sung route `*` cả trong nhóm `/dashboard` để URL sai dạng `/dashboard/abc` không hiển thị màn hình trống
  - Giữ các thư mục vùng tự viết (`contexts/`, `features/`, `store/`, `types/`) trống để tự triển khai ở các task tiếp theo
- AI làm chưa tốt / lưu ý:
  - Ở bước đầu, cần tự kiểm tra lại nhánh Git và kết nối remote GitLab/GitHub để push code và tạo Merge Request theo yêu cầu.
  - Cần tự rà soát, đọc hiểu toàn bộ cấu trúc route và layout trước khi làm tiếp MEX1.20.
- Vùng tự viết: MEX1.10 chưa có code trong vùng tự viết (chưa có hàm thuần, slice Redux, reducer Context hay PrivateRoute).
