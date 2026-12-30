// AI-assisted: Antigravity
import { NavLink } from 'react-router-dom';

function getSidebarLinkClassName({ isActive }: { isActive: boolean }): string {
  return isActive ? 'nav-link active' : 'nav-link';
}

function Sidebar() {
  return (
    <aside className="dashboard-sidebar" aria-label="Dashboard sidebar">
      <p className="sidebar-title">Menu</p>
      <nav className="sidebar-nav" aria-label="Dashboard navigation">
        <NavLink to="/dashboard" end className={getSidebarLinkClassName}>
          Overview
        </NavLink>
        <NavLink
          to="/dashboard/my-courses"
          className={getSidebarLinkClassName}
        >
          My Courses
        </NavLink>
        <NavLink to="/dashboard/settings" className={getSidebarLinkClassName}>
          Settings
        </NavLink>
        <NavLink to="/" className={getSidebarLinkClassName}>
          Back to Home
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;
