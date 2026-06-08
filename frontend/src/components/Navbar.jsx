import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
import Button from './Button.jsx';

function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate('/login');
  };

  const userLinks = isAuthenticated
    ? user?.role === 'admin'
      ? [
          { to: '/admin/dashboard', label: 'Admin Dashboard' },
          { to: '/feedbacks', label: 'Manage Feedbacks' },
        ]
      : [
          { to: '/dashboard', label: 'Dashboard' },
          { to: '/my-feedbacks', label: 'My Feedbacks' },
          { to: '/submit-feedback', label: 'Submit Feedback' },
        ]
    : [
        { to: '/', label: 'Home' },
      ];

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="brand" to="/" onClick={closeMenu}>
          <span className="brand__mark">F</span>
          <span>Feedback System</span>
        </Link>

        <button
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen((value) => !value)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`nav-drawer ${menuOpen ? 'nav-drawer--open' : ''}`}>
          <nav className="nav-links">
            {userLinks.map((link) => (
              <NavLink key={link.to} to={link.to} onClick={closeMenu}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          {!isAuthenticated ? (
            <div className="nav-actions">
              <NavLink to="/login" className="nav-actions__link" onClick={closeMenu}>
                Login
              </NavLink>
              <NavLink to="/register" className="button button--primary" onClick={closeMenu}>
                Get Started
              </NavLink>
            </div>
          ) : (
            <div className="nav-user">
              <div className="nav-user__details">
                <strong>{user.name}</strong>
                <span>{user.role}</span>
              </div>
              <Button variant="secondary" onClick={handleLogout}>
                Logout
              </Button>
            </div>
          )}
        </div>

        {menuOpen ? <button type="button" className="nav-overlay" onClick={closeMenu} /> : null}
      </div>
    </header>
  );
}

export default Navbar;
