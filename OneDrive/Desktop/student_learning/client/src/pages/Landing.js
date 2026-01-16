import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import './Landing.css';

const Landing = () => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [selectedRole, setSelectedRole] = useState(null);

  // If user is logged in, redirect to dashboard
  React.useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    setTimeout(() => {
      navigate(`/${role}-login`);
    }, 300);
  };

  return (
    <div className="landing-container">
      {/* Animated Background */}
      <div className="landing-bg">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      <div className="landing-content">
        {/* Header */}
        <div className="landing-header">
          <div className="landing-logo">
            <div className="logo-icon">📚</div>
            <h1>LearnHub</h1>
          </div>
          <p className="tagline">Where Education Meets Innovation</p>
        </div>

        {/* Role Selection */}
        <div className="role-selection">
          <h2>Welcome! Choose Your Role</h2>
          <p>Start your learning or teaching journey</p>

          <div className="role-cards">
            {/* Student Card */}
            <div 
              className={`role-card student-card ${selectedRole === 'student' ? 'selected' : ''}`}
              onClick={() => handleRoleSelect('student')}
            >
              <div className="card-glow"></div>
              <div className="card-content">
                <div className="role-icon">👨‍🎓</div>
                <h3>Student</h3>
                <p>Learn, practice, and grow</p>
                <ul className="role-benefits">
                  <li>✓ Access to courses</li>
                  <li>✓ AI-powered guidance</li>
                  <li>✓ Track progress</li>
                  <li>✓ Badges & rewards</li>
                </ul>
              </div>
              <button className="role-btn">Get Started</button>
            </div>

            {/* Teacher Card */}
            <div 
              className={`role-card teacher-card ${selectedRole === 'teacher' ? 'selected' : ''}`}
              onClick={() => handleRoleSelect('teacher')}
            >
              <div className="card-glow"></div>
              <div className="card-content">
                <div className="role-icon">👨‍🏫</div>
                <h3>Teacher</h3>
                <p>Educate, inspire, impact</p>
                <ul className="role-benefits">
                  <li>✓ Create classes</li>
                  <li>✓ Track student progress</li>
                  <li>✓ AI insights</li>
                  <li>✓ Content management</li>
                </ul>
              </div>
              <button className="role-btn">Get Started</button>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="landing-features">
          <div className="feature">
            <span className="feature-icon">⚡</span>
            <h4>Fast & Smooth</h4>
            <p>Lightning-quick performance</p>
          </div>
          <div className="feature">
            <span className="feature-icon">🤖</span>
            <h4>AI Powered</h4>
            <p>Smart learning paths</p>
          </div>
          <div className="feature">
            <span className="feature-icon">📊</span>
            <h4>Progress Tracking</h4>
            <p>Real-time analytics</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="landing-footer">
        <p>&copy; 2026 LearnHub. Empowering education worldwide.</p>
      </div>
    </div>
  );
};

export default Landing;
