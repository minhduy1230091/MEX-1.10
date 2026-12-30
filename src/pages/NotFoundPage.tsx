// AI-assisted: Antigravity
import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <section className="placeholder-card">
      <h1>404 - Page Not Found</h1>
      <p>Đường dẫn bạn truy cập không tồn tại.</p>
      <Link to="/" className="inline-link">
        ← Quay về trang chủ
      </Link>
    </section>
  );
}

export default NotFoundPage;
