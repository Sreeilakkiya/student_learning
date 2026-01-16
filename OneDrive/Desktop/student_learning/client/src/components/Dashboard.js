import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Navbar from './Navbar';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  // Sample data for classes
  const myClasses = [
    { id: 1, name: 'Mathematics - Class 10', instructor: 'Dr. Sharma', students: 45, rating: 4.8, nextClass: '2 hours' },
    { id: 2, name: 'Physics - Class 12', instructor: 'Prof. Kumar', students: 38, rating: 4.7, nextClass: '5 hours' },
    { id: 3, name: 'Chemistry - Class 11', instructor: 'Dr. Patel', students: 52, rating: 4.9, nextClass: 'Tomorrow' }
  ];

  // Sample upcoming classes
  const upcomingClasses = [
    { id: 1, name: 'Calculus Fundamentals', time: '2:00 PM', instructor: 'Prof. Singh' },
    { id: 2, name: 'Organic Chemistry', time: '4:30 PM', instructor: 'Dr. Gupta' },
    { id: 3, name: 'Quantum Mechanics', time: '6:00 PM', instructor: 'Prof. Verma' }
  ];

  // Sample assignments
  const recentAssignments = [
    { id: 1, name: 'Algebra Problem Set', dueDate: '2 days', status: 'pending', class: 'Mathematics' },
    { id: 2, name: 'Lab Report - Circuits', dueDate: '5 days', status: 'pending', class: 'Physics' },
    { id: 3, name: 'Structure Analysis', dueDate: '1 day', status: 'submitted', class: 'Chemistry' }
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return '#f97316';
      case 'submitted': return '#10b981';
      case 'graded': return '#6366f1';
      default: return '#64748b';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'pending': return '⏳';
      case 'submitted': return '✓';
      case 'graded': return '📊';
      default: return '📝';
    }
  };

  return (
    <div className="dashboard-wrapper">
      <Navbar />
      
      <div className="dashboard-container">
        {/* Welcome Section */}
        <div className="welcome-section">
          <div className="welcome-content">
            <h1>Welcome back, <span className="user-name">{user?.name}!</span></h1>
            <p>Continue your learning journey and achieve your goals</p>
          </div>
          <div className="welcome-stats">
            {user?.role === 'student' && (
              <>
                <div className="stat-card">
                  <span className="stat-icon">📚</span>
                  <div className="stat-info">
                    <p className="stat-label">Active Classes</p>
                    <p className="stat-value">5</p>
                  </div>
                </div>
                <div className="stat-card">
                  <span className="stat-icon">📝</span>
                  <div className="stat-info">
                    <p className="stat-label">Pending Tasks</p>
                    <p className="stat-value">3</p>
                  </div>
                </div>
                <div className="stat-card">
                  <span className="stat-icon">⭐</span>
                  <div className="stat-info">
                    <p className="stat-label">Average Score</p>
                    <p className="stat-value">85%</p>
                  </div>
                </div>
              </>
            )}
            {user?.role === 'teacher' && (
              <>
                <div className="stat-card">
                  <span className="stat-icon">👥</span>
                  <div className="stat-info">
                    <p className="stat-label">Total Students</p>
                    <p className="stat-value">135</p>
                  </div>
                </div>
                <div className="stat-card">
                  <span className="stat-icon">📊</span>
                  <div className="stat-info">
                    <p className="stat-label">Classes This Week</p>
                    <p className="stat-value">8</p>
                  </div>
                </div>
                <div className="stat-card">
                  <span className="stat-icon">📋</span>
                  <div className="stat-info">
                    <p className="stat-label">Pending Reviews</p>
                    <p className="stat-value">12</p>
                  </div>
                </div>
              </>
            )}
            {user?.role === 'admin' && (
              <>
                <div className="stat-card">
                  <span className="stat-icon">👥</span>
                  <div className="stat-info">
                    <p className="stat-label">Total Users</p>
                    <p className="stat-value">1,245</p>
                  </div>
                </div>
                <div className="stat-card">
                  <span className="stat-icon">📚</span>
                  <div className="stat-info">
                    <p className="stat-label">Active Classes</p>
                    <p className="stat-value">48</p>
                  </div>
                </div>
                <div className="stat-card">
                  <span className="stat-icon">✅</span>
                  <div className="stat-info">
                    <p className="stat-label">System Health</p>
                    <p className="stat-value">99.8%</p>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* My Classes Section */}
        <div className="dashboard-section">
          <div className="section-header">
            <h2>My Classes</h2>
            <button className="view-all-btn" onClick={() => navigate('/classes')}>View All →</button>
          </div>
          <div className="classes-grid">
            {myClasses.map((cls) => (
              <div key={cls.id} className="class-card">
                <div className="class-card-header">
                  <div className="class-header-content">
                    <h3>{cls.name}</h3>
                    <p className="instructor">👨‍🏫 {cls.instructor}</p>
                  </div>
                  <div className="class-rating">
                    <span className="rating-star">⭐</span>
                    <span className="rating-value">{cls.rating}</span>
                  </div>
                </div>
                <div className="class-card-body">
                  <div className="class-info">
                    <span className="info-item">👥 {cls.students} students</span>
                    <span className="info-item">⏰ Next: {cls.nextClass}</span>
                  </div>
                </div>
                <button className="class-card-btn">Join Class</button>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Classes Section */}
        {user?.role === 'student' && (
          <div className="dashboard-section">
            <div className="section-header">
              <h2>Today's Classes</h2>
              <button className="view-all-btn" onClick={() => navigate('/live-classes')}>See Schedule →</button>
            </div>
            <div className="upcoming-classes">
              {upcomingClasses.map((cls) => (
                <div key={cls.id} className="upcoming-class-card">
                  <div className="live-indicator">🔴 LIVE</div>
                  <div className="upcoming-content">
                    <h4>{cls.name}</h4>
                    <p className="upcoming-info">👨‍🏫 {cls.instructor} • {cls.time}</p>
                  </div>
                  <button className="join-btn">Join Now</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recent Assignments Section */}
        <div className="dashboard-section">
          <div className="section-header">
            <h2>Recent Assignments</h2>
            <button className="view-all-btn" onClick={() => navigate('/assignments')}>View All →</button>
          </div>
          <div className="assignments-list">
            {recentAssignments.map((assignment) => (
              <div key={assignment.id} className="assignment-item">
                <div className="assignment-icon" style={{ backgroundColor: getStatusColor(assignment.status) }}>
                  {getStatusIcon(assignment.status)}
                </div>
                <div className="assignment-content">
                  <h4>{assignment.name}</h4>
                  <p className="assignment-meta">{assignment.class} • Due in {assignment.dueDate}</p>
                </div>
                <span className="assignment-status" style={{ color: getStatusColor(assignment.status) }}>
                  {assignment.status.charAt(0).toUpperCase() + assignment.status.slice(1)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions Section */}
        <div className="dashboard-section">
          <h2>Quick Actions</h2>
          <div className="quick-actions-grid">
            <button className="action-card" onClick={() => navigate('/classes')}>
              <span className="action-icon">📚</span>
              <h4>Browse Classes</h4>
              <p>Explore new courses</p>
            </button>
            <button className="action-card" onClick={() => navigate('/notes')}>
              <span className="action-icon">📝</span>
              <h4>Study Notes</h4>
              <p>Access your materials</p>
            </button>
            <button className="action-card" onClick={() => navigate('/progress')}>
              <span className="action-icon">📊</span>
              <h4>My Progress</h4>
              <p>Track your performance</p>
            </button>
            <button className="action-card" onClick={() => navigate('/assignments')}>
              <span className="action-icon">✅</span>
              <h4>Assignments</h4>
              <p>Submit your work</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
