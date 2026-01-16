import React from 'react';
import Navbar from '../components/Navbar';
import './Pages.css';

const Progress = () => {
  const subjectProgress = [
    { subject: 'Mathematics', overall: 92, tests: 8, assignments: 12, avgScore: 88 },
    { subject: 'Physics', overall: 87, tests: 6, assignments: 10, avgScore: 85 },
    { subject: 'Chemistry', overall: 89, tests: 7, assignments: 11, avgScore: 87 },
    { subject: 'English', overall: 84, tests: 5, assignments: 9, avgScore: 82 },
  ];

  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="page-container">
        <div className="page-header">
          <h1>My Progress</h1>
          <p>Track your performance and improvement over time</p>
        </div>

        <div className="stats-grid">
          <div className="stat-box">
            <h3>Overall Score</h3>
            <div className="stat-big-number">88%</div>
            <p className="stat-label">Average across all subjects</p>
          </div>
          <div className="stat-box">
            <h3>Tests Completed</h3>
            <div className="stat-big-number">26</div>
            <p className="stat-label">Out of 30 scheduled</p>
          </div>
          <div className="stat-box">
            <h3>Assignments Done</h3>
            <div className="stat-big-number">42</div>
            <p className="stat-label">All submitted on time</p>
          </div>
          <div className="stat-box">
            <h3>Attendance</h3>
            <div className="stat-big-number">96%</div>
            <p className="stat-label">Excellent attendance record</p>
          </div>
        </div>

        <div className="content-table-wrapper">
          <h2>Subject-wise Performance</h2>
          <table className="content-table">
            <thead>
              <tr>
                <th>Subject</th>
                <th>Overall Score</th>
                <th>Tests</th>
                <th>Assignments</th>
                <th>Average</th>
              </tr>
            </thead>
            <tbody>
              {subjectProgress.map((subject, idx) => (
                <tr key={idx}>
                  <td>{subject.subject}</td>
                  <td><span className="badge badge-primary">{subject.overall}%</span></td>
                  <td>{subject.tests}</td>
                  <td>{subject.assignments}</td>
                  <td><strong>{subject.avgScore}%</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Progress;
