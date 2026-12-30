// AI-assisted: Antigravity
import { Link } from 'react-router-dom';

function LoginPage() {
  return (
    <section className="placeholder-card">
      <h1>Login Page</h1>
      <p>Trang đăng nhập (placeholder cho MEX1.10, chưa xử lý auth).</p>
      <Link to="/dashboard" className="inline-link">
        Vào Dashboard →
      </Link>
    </section>
  );
}

export default LoginPage;
