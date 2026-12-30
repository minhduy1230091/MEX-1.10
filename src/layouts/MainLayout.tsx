// AI-assisted: Antigravity
import { Outlet } from 'react-router-dom';
import Header from '../components/Header';

function MainLayout() {
  return (
    <div className="app-shell">
      <Header />
      <main className="main-content">
        <Outlet />
      </main>
      <footer className="site-footer">
        © 2026 EduPro LMS. All rights reserved.
      </footer>
    </div>
  );
}

export default MainLayout;
