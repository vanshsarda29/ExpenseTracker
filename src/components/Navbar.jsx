import { NavLink } from 'react-router-dom';
import './Navbar.css';

const NAV_ITEMS = [
  { path: '/dashboard', label: 'Dashboard', icon: '📊' },
  { path: '/transactions', label: 'Transactions', icon: '💳' },
  { path: '/transactions/new', label: 'Add New', icon: '➕' },
  { path: '/budget', label: 'Budget', icon: '🎯' },
  { path: '/analytics', label: 'Analytics', icon: '📈' },
];

const NavItem = ({ path, label, icon, onClick }) => (
  <NavLink
    to={path}
    className={({ isActive }) => `nav-item ${isActive ? 'nav-item--active' : ''}`}
    onClick={onClick}
    end={path === '/transactions'}
  >
    <span className="nav-item__icon">{icon}</span>
    <span className="nav-item__label">{label}</span>
  </NavLink>
);

const Navbar = () => {
  const handleMobileClose = () => {
    const checkbox = document.getElementById('nav-toggle');
    if (checkbox) checkbox.checked = false;
  };

  return (
    <>
      {/* Mobile hamburger toggle */}
      <input type="checkbox" id="nav-toggle" className="nav-toggle" />
      <label htmlFor="nav-toggle" className="nav-toggle-label">
        <span className="hamburger"></span>
      </label>

      {/* Overlay for mobile */}
      <label htmlFor="nav-toggle" className="nav-overlay"></label>

      <nav className="navbar" id="main-navbar">
        <div className="navbar__brand">
          <span className="navbar__logo">💰</span>
          <h1 className="navbar__title">FinTrack</h1>
        </div>

        <div className="navbar__menu">
          {NAV_ITEMS.map((item) => (
            <NavItem key={item.path} {...item} onClick={handleMobileClose} />
          ))}
        </div>

        <div className="navbar__footer">
          <p className="navbar__version">v1.0.0</p>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
