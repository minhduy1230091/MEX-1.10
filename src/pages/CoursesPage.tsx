// AI-assisted: Antigravity
import { Link } from 'react-router-dom';

function CoursesPage() {
  return (
    <section className="placeholder-card">
      <h1>Courses Page</h1>
      <p>Danh sách khóa học (placeholder cho MEX1.10).</p>
      <Link to="/courses/1" className="inline-link">
        Thử điều hướng tới chi tiết khóa học (/courses/1) →
      </Link>
    </section>
  );
}

export default CoursesPage;
