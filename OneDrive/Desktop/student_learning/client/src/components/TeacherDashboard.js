import React from 'react';
import './TeacherDashboard.css';

const TeacherDashboard = () => {

  const stats = [
    { label: 'Total Students', value: '145', icon: '👥', trend: '+12 this month' },
    { label: 'Active Classes', value: '8', icon: '📚', trend: 'This semester' },
    { label: 'Pending Reviews', value: '23', icon: '✏️', trend: 'Assignments' },
    { label: 'Avg Performance', value: '78%', icon: '📊', trend: '+3% from last month' }
  ];

  const recentClasses = [
    { id: 1, name: 'Class 10 - Mathematics', students: 35, nextClass: 'Today 2:00 PM', status: 'Active' },
    { id: 2, name: 'Class 9 - Science', students: 28, nextClass: 'Tomorrow 10:00 AM', status: 'Active' },
    { id: 3, name: 'Class 11 - Physics', students: 42, nextClass: 'Dec 20 3:00 PM', status: 'Scheduled' },
  ];

  const pendingTasks = [
    { id: 1, title: 'Review Math Assignments - Class 10', due: 'Today', priority: 'High' },
    { id: 2, title: 'Upload Chapter 5 Slides', due: 'Tomorrow', priority: 'Medium' },
    { id: 3, title: 'Evaluate Class 9 Quiz Papers', due: 'Dec 22', priority: 'Medium' },
  ];

  const studentPerformance = [
    { name: 'Arjun Singh', score: 92, improvement: '+8%', status: 'Excellent' },
    { name: 'Priya Patel', score: 85, improvement: '+5%', status: 'Good' },
    { name: 'Rajesh Kumar', score: 72, improvement: '-2%', status: 'Needs attention' },
  ];

  return (
    <div className="teacher-dashboard">
      {/* Header */}
      <div className="teacher-header">
        <div className="header-content">
          <h1>Welcome back, Prof. Sharma! 👨‍🏫</h1>
          <p>Here's your teaching overview for today</p>
        </div>
        <button className="header-btn">Create Class</button>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        {stats.map((stat, idx) => (
          <div key={idx} className="stat-card">
            <div className="stat-header">
              <span className="stat-icon">{stat.icon}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-trend">{stat.trend}</div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="content-grid">
        {/* Active Classes Section */}
        <div className="section-card">
          <div className="section-header">
            <h2>📚 Your Classes</h2>
            <a href="#" className="view-all">View All</a>
          </div>
          <div className="classes-list">
            {recentClasses.map((cls) => (
              <div key={cls.id} className="class-item">
                <div className="class-info">
                  <h4>{cls.name}</h4>
                  <p className="class-meta">{cls.students} students • {cls.nextClass}</p>
                </div>
                <div className="class-actions">
                  <span className={`status-badge ${cls.status.toLowerCase()}`}>
                    {cls.status}
                  </span>
                  <button className="action-btn">Manage</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pending Tasks Section */}
        <div className="section-card">
          <div className="section-header">
            <h2>✅ Pending Tasks</h2>
            <a href="#" className="view-all">View All</a>
          </div>
          <div className="tasks-list">
            {pendingTasks.map((task) => (
              <div key={task.id} className="task-item">
                <div className="task-left">
                  <input type="checkbox" />
                  <div className="task-info">
                    <h4>{task.title}</h4>
                    <p className="task-due">Due: {task.due}</p>
                  </div>
                </div>
                <span className={`priority-badge ${task.priority.toLowerCase()}`}>
                  {task.priority}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Student Performance Section */}
      <div className="section-card full-width">
        <div className="section-header">
          <h2>📈 Top Performing Students</h2>
          <select className="filter-select">
            <option>This Month</option>
            <option>Last Month</option>
            <option>This Semester</option>
          </select>
        </div>
        <div className="performance-table">
          <div className="table-header">
            <div className="col">Student Name</div>
            <div className="col">Score</div>
            <div className="col">Improvement</div>
            <div className="col">Status</div>
          </div>
          {studentPerformance.map((student, idx) => (
            <div key={idx} className="table-row">
              <div className="col">
                <div className="student-avatar">{student.name.charAt(0)}</div>
                {student.name}
              </div>
              <div className="col">
                <div className="score-bar">
                  <div className="score-fill" style={{ width: `${student.score}%` }}></div>
                </div>
                <span className="score-text">{student.score}%</span>
              </div>
              <div className="col">{student.improvement}</div>
              <div className="col">
                <span className={`status-badge small ${student.status.toLowerCase()}`}>
                  {student.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <button className="action-card">
          <span className="action-icon">📤</span>
          <span className="action-label">Upload Content</span>
        </button>
        <button className="action-card">
          <span className="action-icon">📝</span>
          <span className="action-label">Create Assignment</span>
        </button>
        <button className="action-card">
          <span className="action-icon">📊</span>
          <span className="action-label">View Insights</span>
        </button>
        <button className="action-card">
          <span className="action-icon">💬</span>
          <span className="action-label">Message Class</span>
        </button>
      </div>
    </div>
  );
};

export default TeacherDashboard;
