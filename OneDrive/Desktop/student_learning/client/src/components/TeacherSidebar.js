import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './TeacherSidebar.css';

const TeacherSidebar = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊', path: '/teacher-dashboard' },
    { id: 'classes', label: 'Classes', icon: '📚', path: '/teacher/classes' },
    { id: 'students', label: 'Students', icon: '👥', path: '/teacher/students' },
    { id: 'content', label: 'Content Upload', icon: '📤', path: '/teacher/content' },
    { id: 'assignments', label: 'Assignments', icon: '✏️', path: '/teacher/assignments' },
    { id: 'insights', label: 'AI Insights', icon: '🤖', path: '/teacher/insights' },
    { id: 'settings', label: 'Settings', icon: '⚙️', path: '/teacher/settings' },
  ];

  const handleMenuClick = (item) => {
    navigate(item.path);
    if (window.innerWidth <= 768) {
      onClose();
    }
  };

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div className="sidebar-overlay" onClick={onClose}></div>
      )}

      {/* Sidebar */}
      <div className={`teacher-sidebar ${isOpen ? 'open' : ''}`}>
        {/* Header */}
        <div className="sidebar-header">
          <h2>🎓 LearnHub</h2>
          <button className="sidebar-close" onClick={onClose}>✕</button>
        </div>

        {/* Profile Section */}
        <div className="sidebar-profile">
          <div className="profile-avatar">👨‍🏫</div>
          <div className="profile-info">
            <p className="profile-name">Prof. Sharma</p>
            <p className="profile-role">Teacher</p>
          </div>
        </div>

        {/* Menu Items */}
        <nav className="sidebar-menu">
          {menuItems.map((item) => (
            <button
              key={item.id}
              className={`menu-item ${isActive(item.path) ? 'active' : ''}`}
              onClick={() => handleMenuClick(item)}
            >
              <span className="menu-icon">{item.icon}</span>
              <span className="menu-label">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Logout */}
        <div className="sidebar-footer">
          <button className="logout-btn">
            <span>🚪</span>
            <span>Logout</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default TeacherSidebar;
