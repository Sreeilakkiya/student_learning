import React, { useState } from 'react';
import './StudentDashboard.css';

const StudentDashboard = () => {
  const [xp] = useState(2450);
  const [streak] = useState(7);
  const [level] = useState(5);

  const userStats = {
    name: 'Arjun',
    level: level,
    xp: xp,
    xpMax: 5000,
    streak: streak,
    badges: 12,
    avatar: '👨‍🎓'
  };

  const learningPath = [
    { id: 1, title: 'Algebra Fundamentals', progress: 85, status: 'In Progress', icon: '📐', lessons: '12/15' },
    { id: 2, title: 'Geometry Basics', progress: 60, status: 'In Progress', icon: '📏', lessons: '9/15' },
    { id: 3, title: 'Trigonometry', progress: 30, status: 'Upcoming', icon: '📊', lessons: '4/20' },
  ];

  const todayLessons = [
    { id: 1, title: 'Quadratic Equations', subject: 'Math', duration: '25 min', points: 100 },
    { id: 2, title: 'Newton\'s Laws', subject: 'Physics', duration: '30 min', points: 120 },
    { id: 3, title: 'Photosynthesis', subject: 'Biology', duration: '20 min', points: 80 },
  ];

  const badges = [
    { icon: '🌟', name: 'Rising Star', unlocked: true },
    { icon: '🔥', name: '7-Day Streak', unlocked: true },
    { icon: '📚', name: 'Chapter Master', unlocked: true },
    { icon: '⚡', name: 'Speed Learner', unlocked: false },
    { icon: '🎯', name: 'Perfect Score', unlocked: false },
    { icon: '👑', name: 'Leaderboard King', unlocked: false },
  ];

  const handleAddXP = (points) => {
    // XP system - can be extended with state management
    console.log('Add XP:', points);
  };

  const xpPercentage = (xp / userStats.xpMax) * 100;

  return (
    <div className="student-dashboard">
      {/* Welcome Section */}
      <div className="welcome-section">
        <div className="welcome-card">
          <div className="welcome-content">
            <h1>Welcome back, {userStats.name}! 🎉</h1>
            <p>Keep the momentum going. Complete today's lessons and earn rewards!</p>
          </div>
          <div className="welcome-animation">
            <div className="floating-shape shape-1">✨</div>
            <div className="floating-shape shape-2">🚀</div>
            <div className="floating-shape shape-3">⭐</div>
          </div>
        </div>
      </div>

      {/* User Stats Bar */}
      <div className="user-stats-bar">
        <div className="stat-item">
          <div className="stat-icon">👤</div>
          <div className="stat-info">
            <p className="stat-label">Level</p>
            <p className="stat-value">{userStats.level}</p>
          </div>
        </div>

        <div className="stat-item xp-stat">
          <div className="xp-container">
            <svg className="xp-circle" viewBox="0 0 100 100">
              <circle className="xp-bg" cx="50" cy="50" r="45" />
              <circle
                className="xp-fill"
                cx="50"
                cy="50"
                r="45"
                style={{
                  strokeDasharray: `${xpPercentage * 2.83} 283`,
                }}
              />
            </svg>
            <div className="xp-text">
              <p className="xp-label">XP</p>
              <p className="xp-value">{Math.floor(xp / 100)}K</p>
            </div>
          </div>
        </div>

        <div className="stat-item">
          <div className="stat-icon">🔥</div>
          <div className="stat-info">
            <p className="stat-label">Streak</p>
            <p className="stat-value">{userStats.streak} Days</p>
          </div>
        </div>

        <div className="stat-item">
          <div className="stat-icon">🏆</div>
          <div className="stat-info">
            <p className="stat-label">Badges</p>
            <p className="stat-value">{userStats.badges}</p>
          </div>
        </div>
      </div>

      {/* Today's Learning */}
      <div className="section">
        <div className="section-header">
          <h2>📚 Today's Learning</h2>
          <a href="#" className="view-all">View Schedule</a>
        </div>
        <div className="lessons-grid">
          {todayLessons.map((lesson) => (
            <div key={lesson.id} className="lesson-card">
              <div className="lesson-header">
                <h3>{lesson.title}</h3>
                <span className="lesson-subject">{lesson.subject}</span>
              </div>
              <div className="lesson-footer">
                <span className="lesson-duration">⏱️ {lesson.duration}</span>
                <button className="lesson-btn">Start</button>
              </div>
              <div className="lesson-points">+{lesson.points} XP</div>
            </div>
          ))}
        </div>
      </div>

      {/* Learning Path */}
      <div className="section">
        <div className="section-header">
          <h2>🎯 Your Learning Path</h2>
        </div>
        <div className="learning-path">
          {learningPath.map((course, idx) => (
            <div key={course.id} className="course-card">
              <div className="course-icon">{course.icon}</div>
              <div className="course-info">
                <h3>{course.title}</h3>
                <p className="course-lessons">{course.lessons} lessons</p>
              </div>
              <div className="progress-container">
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${course.progress}%` }}></div>
                </div>
                <span className="progress-text">{course.progress}%</span>
              </div>
              <span className={`course-status ${course.status.toLowerCase().replace(/\s/g, '-')}`}>
                {course.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Badges Section */}
      <div className="section">
        <div className="section-header">
          <h2>🏅 Achievements</h2>
        </div>
        <div className="badges-grid">
          {badges.map((badge, idx) => (
            <div key={idx} className={`badge-item ${badge.unlocked ? 'unlocked' : 'locked'}`}>
              <div className="badge-circle">
                {badge.icon}
              </div>
              <p className="badge-name">{badge.name}</p>
              {!badge.unlocked && <div className="badge-lock">🔒</div>}
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions-student">
        <button className="action-btn">📖 Browse Courses</button>
        <button className="action-btn">⚡ Practice Mode</button>
        <button className="action-btn">📊 View Progress</button>
        <button className="action-btn">🎮 Take Quiz</button>
      </div>
    </div>
  );
};

export default StudentDashboard;
