import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './StudentNav.css';

const StudentNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { id: 'home', label: 'Home', icon: '🏠', path: '/student-dashboard' },
    { id: 'learn', label: 'Learn', icon: '📚', path: '/student/learn' },
    { id: 'practice', label: 'Practice', icon: '⚡', path: '/student/practice' },
    { id: 'profile', label: 'Profile', icon: '👤', path: '/student/profile' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="student-nav">
      <div className="nav-container">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${isActive(item.path) ? 'active' : ''}`}
            onClick={() => navigate(item.path)}
            title={item.label}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default StudentNav;
