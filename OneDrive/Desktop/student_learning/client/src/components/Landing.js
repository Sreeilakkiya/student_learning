import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Landing.css';

const Landing = () => {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState(null);

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    setTimeout(() => {
      navigate(`/${role.toLowerCase()}-login`);
    }, 400);
  };

  return (
    <div className="landing-page">
      {/* Animated Background */}
      <div className="landing-background">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      {/* Content */}
      <div className="landing-content">
        {/* Logo/Header */}
        <div className="landing-header">
          <h1 className="landing-title">
            <span className="title-gradient">LearnHub</span>
          </h1>
          <p className="landing-subtitle">
            Your Premium Learning Companion
          </p>
        </div>

        {/* Role Selection Cards */}
        <div className="role-selection">
          {/* Teacher Role Card */}
          <div
            className={`role-card ${selectedRole === 'Teacher' ? 'selected' : ''}`}
            onClick={() => handleRoleSelect('Teacher')}
          >
            <div className="card-icon">👨‍🏫</div>
            <h2>Teacher</h2>
            <p className="role-description">
              Teach, inspire, and track your students' progress
            </p>
            <ul className="role-features">
              <li>✓ Manage Classes</li>
              <li>✓ Upload Content</li>
              <li>✓ Track Performance</li>
              <li>✓ AI Insights</li>
            </ul>
            <button className="role-btn">Continue as Teacher</button>
          </div>

          {/* Student Role Card */}
          <div
            className={`role-card ${selectedRole === 'Student' ? 'selected' : ''}`}
            onClick={() => handleRoleSelect('Student')}
          >
            <div className="card-icon">👨‍🎓</div>
            <h2>Student</h2>
            <p className="role-description">
              Learn, practice, and achieve your academic goals
            </p>
            <ul className="role-features">
              <li>✓ 1000+ Courses</li>
              <li>✓ Practice Quizzes</li>
              <li>✓ Gamified Learning</li>
              <li>✓ AI Doubt Solver</li>
            </ul>
            <button className="role-btn">Continue as Student</button>
          </div>
        </div>

        {/* Features Section */}
        <div className="features-section">
          <h3>Why Choose LearnHub?</h3>
          <div className="features-grid">
            <div className="feature-item">
              <span className="feature-icon">🚀</span>
              <h4>Fast & Efficient</h4>
              <p>Optimized learning experience for maximum productivity</p>
            </div>
            <div className="feature-item">
              <span className="feature-icon">🎓</span>
              <h4>Expert Content</h4>
              <p>Curated by top educators and subject matter experts</p>
            </div>
            <div className="feature-item">
              <span className="feature-icon">🏆</span>
              <h4>Gamified</h4>
              <p>Earn rewards, badges, and compete on leaderboards</p>
            </div>
            <div className="feature-item">
              <span className="feature-icon">🤖</span>
              <h4>AI Powered</h4>
              <p>Smart doubt solver and personalized learning paths</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="landing-footer">
          <p>Join 1M+ learners and 50K+ teachers worldwide</p>
        </div>
      </div>
    </div>
  );
};

export default Landing;
