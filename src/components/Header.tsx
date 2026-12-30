// AI-assisted: Antigravity
import { NavLink } from 'react-router-dom';

function getNavLinkClassName({ isActive }: { isActive: boolean }): string {
  return isActive ? 'nav-link active' : 'nav-link';
}

function getLoginLinkClassName({ isActive }: { isActive: boolean }): string {
  return isActive ? 'nav-link nav-link-login active' : 'nav-link nav-link-login';
}

function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <NavLink to="/" className="brand">
          EduPro
        </NavLink>
        <nav className="main-nav" aria-label="Main navigation">
          <NavLink to="/" end className={getNavLinkClassName}>
            Home
          </NavLink>
          <NavLink to="/courses" className={getNavLinkClassName}>
            Courses
          </NavLink>
          <NavLink to="/favorites" className={getNavLinkClassName}>
            Favorites
          </NavLink>
          <NavLink to="/dashboard" className={getNavLinkClassName}>
            Dashboard
          </NavLink>
          <NavLink to="/login" className={getLoginLinkClassName}>
            Login
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;
