// AI-assisted: Antigravity
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <section className="placeholder-card">
      <h1>Home Page</h1>
      <p>Trang chủ EduPro Mini LMS Dashboard (placeholder cho MEX1.10).</p>
      <Link to="/courses" className="inline-link">
        Xem danh sách khóa học →
      </Link>
    </section>
  );
}

export default HomePage;
