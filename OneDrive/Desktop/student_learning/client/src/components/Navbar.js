import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navigateTo = (path) => {
    navigate(path);
    setIsMenuOpen(false);
  };

  const navLinks = {
    student: [
      { label: 'Dashboard', path: '/dashboard' },
      { label: 'My Classes', path: '/classes' },
      { label: 'Live Classes', path: '/live-classes' },
      { label: 'Assignments', path: '/assignments' },
      { label: 'Notes', path: '/notes' },
      { label: 'Progress', path: '/progress' }
    ],
    teacher: [
      { label: 'Dashboard', path: '/dashboard' },
      { label: 'My Classes', path: '/classes' },
      { label: 'Live Classes', path: '/live-classes' },
      { label: 'Assignments', path: '/assignments' },
      { label: 'Students', path: '/students' },
      { label: 'Analytics', path: '/analytics' }
    ],
    admin: [
      { label: 'Dashboard', path: '/dashboard' },
      { label: 'Users', path: '/users' },
      { label: 'Classes', path: '/classes' },
      { label: 'Analytics', path: '/analytics' },
      { label: 'Settings', path: '/settings' }
    ]
  };

  const currentLinks = navLinks[user?.role] || navLinks.student;

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo">
          <div className="logo-icon">📚</div>
          <span className="logo-text">Vedantu</span>
        </div>

        {/* Desktop Navigation */}
        <div className="nav-links-desktop">
          {currentLinks.map((link) => (
            <button
              key={link.path}
              className="nav-link"
              onClick={() => navigateTo(link.path)}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Right Section */}
        <div className="navbar-right">
          {/* Notifications */}
          <button className="notification-btn">
            🔔
            <span className="notification-badge">3</span>
          </button>

          {/* User Profile Dropdown */}
          <div className="profile-dropdown">
            <button
              className="profile-btn"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <div className="profile-avatar">{user?.name?.charAt(0).toUpperCase()}</div>
              <span className="profile-name">{user?.name}</span>
              <span className={`dropdown-arrow ${isMenuOpen ? 'open' : ''}`}>⌄</span>
            </button>

            {isMenuOpen && (
              <div className="dropdown-menu">
                <div className="dropdown-header">
                  <p className="user-email">{user?.email}</p>
                  <p className="user-role">{user?.role.toUpperCase()}</p>
                </div>
                <hr className="dropdown-divider" />
                <button className="dropdown-item" onClick={() => navigateTo('/profile')}>
                  👤 My Profile
                </button>
                <button className="dropdown-item" onClick={() => navigateTo('/settings')}>
                  ⚙️ Settings
                </button>
                <button className="dropdown-item" onClick={() => navigateTo('/help')}>
                  ❓ Help & Support
                </button>
                <hr className="dropdown-divider" />
                <button className="dropdown-item logout-btn" onClick={handleLogout}>
                  🚪 Logout
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="mobile-menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          ☰
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="nav-links-mobile">
          {currentLinks.map((link) => (
            <button
              key={link.path}
              className="mobile-nav-link"
              onClick={() => navigateTo(link.path)}
            >
              {link.label}
            </button>
          ))}
          <hr />
          <button className="mobile-nav-link" onClick={() => navigateTo('/profile')}>
            👤 Profile
          </button>
          <button className="mobile-nav-link logout-btn" onClick={handleLogout}>
            🚪 Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
