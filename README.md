# EduPro – Mini LMS Dashboard (MEX1.10)

Khung dự án (project skeleton) và cấu trúc routing cho bài **MEX1. Module Project: Mini LMS Dashboard v1.2** — hoàn thiện đến **Task MEX1.10**.

## Tech Stack (MEX1.10)
- Vite + React + TypeScript
- React Router (`react-router-dom`)
- CSS thuần tối giản (chuẩn bị sẵn cấu trúc cho Tailwind CSS & Sass module ở các task sau)

## Cách chạy dự án

```bash
npm install
npm run dev
```

Kiểm tra lint và build:

```bash
npm run lint
npm run build
```

## Cấu trúc thư mục

```text
src/
├── components/         # Header, Sidebar
├── contexts/           # (Chuẩn bị cho ThemeContext ở MEX1.60)
├── features/           # Các module tính năng
│   ├── auth/
│   ├── courses/
│   ├── dashboard/
│   └── favorites/
├── layouts/            # MainLayout (public), DashboardLayout (private)
├── pages/              # Các trang placeholder phục vụ test routing
│   ├── HomePage.tsx
│   ├── CoursesPage.tsx
│   ├── CourseDetailPage.tsx
│   ├── FavoritesPage.tsx
│   ├── LoginPage.tsx
│   ├── DashboardPage.tsx
│   ├── MyCoursesPage.tsx
│   ├── SettingsPage.tsx
│   └── NotFoundPage.tsx
├── routes/             # AppRoutes.tsx (cấu hình nested routing tập trung)
├── store/              # (Chuẩn bị cho Redux Toolkit ở MEX1.60)
├── styles/             # global.css
├── types/              # (Chuẩn bị khai báo TypeScript types ở các task sau)
├── App.tsx
├── main.tsx
└── vite-env.d.ts
```

## Danh sách routes

| Đường dẫn | Layout | Trang |
| --- | --- | --- |
| `/` | `MainLayout` | `HomePage` |
| `/courses` | `MainLayout` | `CoursesPage` |
| `/courses/:id` | `MainLayout` | `CourseDetailPage` |
| `/favorites` | `MainLayout` | `FavoritesPage` |
| `/login` | `MainLayout` | `LoginPage` |
| `/dashboard` | `DashboardLayout` | `DashboardPage` |
| `/dashboard/my-courses` | `DashboardLayout` | `MyCoursesPage` |
| `/dashboard/settings` | `DashboardLayout` | `SettingsPage` |
| `*` | `MainLayout` / `DashboardLayout` | `NotFoundPage` |

> Ghi chú: Link tới `/landing/index.html` có thể thêm vào `Header.tsx` nếu triển khai task tự chọn **MEX1.15**.

## AI Usage
Xem chi tiết khai báo sử dụng AI tại [AI_LOG.md](./AI_LOG.md).
