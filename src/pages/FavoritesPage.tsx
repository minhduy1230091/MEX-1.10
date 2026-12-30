// AI-assisted: Antigravity
import { Link } from 'react-router-dom';

function FavoritesPage() {
  return (
    <section className="placeholder-card">
      <h1>Favorite Courses</h1>
      <p>Trang khóa học yêu thích (placeholder cho MEX1.10).</p>
      <Link to="/courses" className="inline-link">
        Khám phá khóa học →
      </Link>
    </section>
  );
}

export default FavoritesPage;
