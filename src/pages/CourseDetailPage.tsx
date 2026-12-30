// AI-assisted: Antigravity
import { Link, useParams } from 'react-router-dom';

function CourseDetailPage() {
  const { id } = useParams();

  return (
    <section className="placeholder-card">
      <h1>Course Detail Page</h1>
      <p>Chi tiết khóa học với id từ URL: {id ?? 'không xác định'}.</p>
      <Link to="/courses" className="inline-link">
        ← Quay lại danh sách khóa học
      </Link>
    </section>
  );
}

export default CourseDetailPage;
