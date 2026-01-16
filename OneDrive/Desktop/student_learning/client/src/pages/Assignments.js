import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import './Pages.css';

const Assignments = () => {
  const { user } = useContext(AuthContext);
  const [filterStatus, setFilterStatus] = useState('all');

  const allAssignments = [
    { id: 1, name: 'Algebra Problem Set 5', class: 'Mathematics', dueDate: '2025-01-20', status: 'pending', submissions: 0, maxMarks: 100, marksObtained: null },
    { id: 2, name: 'Lab Report - Circuits', class: 'Physics', dueDate: '2025-01-22', status: 'pending', submissions: 0, maxMarks: 50, marksObtained: null },
    { id: 3, name: 'Structure Analysis Essay', class: 'Chemistry', dueDate: '2025-01-19', status: 'submitted', submissions: 1, maxMarks: 75, marksObtained: 68 },
    { id: 4, name: 'Calculus Integration Problems', class: 'Mathematics', dueDate: '2025-01-15', status: 'graded', submissions: 1, maxMarks: 100, marksObtained: 92 },
    { id: 5, name: 'Photosynthesis Project', class: 'Biology', dueDate: '2025-01-23', status: 'pending', submissions: 0, maxMarks: 50, marksObtained: null },
    { id: 6, name: 'Paragraph Writing - English', class: 'English', dueDate: '2025-01-18', status: 'graded', submissions: 1, maxMarks: 25, marksObtained: 22 },
  ];

  const filteredAssignments = allAssignments.filter((assignment) => {
    if (filterStatus === 'all') return true;
    return assignment.status === filterStatus;
  });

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

  const getDaysRemaining = (dueDate) => {
    const due = new Date(dueDate);
    const today = new Date();
    const diff = due - today;
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    if (days < 0) return `${Math.abs(days)} days overdue`;
    return `${days} days remaining`;
  };

  return (
    <div className="page-wrapper">
      <Navbar />
      
      <div className="page-container">
        {/* Page Header */}
        <div className="page-header">
          <h1>Assignments</h1>
          <p>View, submit, and track your assignments</p>
        </div>

        {/* Filter Section */}
        <div className="filter-section-inline">
          <h3>Filter by Status</h3>
          <div className="filter-buttons">
            <button className={`filter-btn ${filterStatus === 'all' ? 'active' : ''}`} onClick={() => setFilterStatus('all')}>
              All Assignments
            </button>
            <button className={`filter-btn ${filterStatus === 'pending' ? 'active' : ''}`} onClick={() => setFilterStatus('pending')}>
              ⏳ Pending
            </button>
            <button className={`filter-btn ${filterStatus === 'submitted' ? 'active' : ''}`} onClick={() => setFilterStatus('submitted')}>
              ✓ Submitted
            </button>
            <button className={`filter-btn ${filterStatus === 'graded' ? 'active' : ''}`} onClick={() => setFilterStatus('graded')}>
              📊 Graded
            </button>
          </div>
        </div>

        {/* Results Count */}
        <div className="results-info">
          <p>Showing {filteredAssignments.length} assignment{filteredAssignments.length !== 1 ? 's' : ''}</p>
        </div>

        {/* Assignments List */}
        <div className="assignments-detail-list">
          {filteredAssignments.map((assignment) => (
            <div key={assignment.id} className="assignment-detail-card">
              <div className="assignment-header">
                <div className="assignment-title">
                  <div className="assignment-status-badge" style={{ backgroundColor: getStatusColor(assignment.status) }}>
                    {getStatusIcon(assignment.status)}
                  </div>
                  <div className="assignment-title-content">
                    <h3>{assignment.name}</h3>
                    <p className="assignment-class">📚 {assignment.class}</p>
                  </div>
                </div>
                <div className="assignment-marks" style={{ color: getStatusColor(assignment.status) }}>
                  {assignment.status === 'graded' ? (
                    <>
                      <span className="marks-value">{assignment.marksObtained}/{assignment.maxMarks}</span>
                      <span className="percentage">({Math.round((assignment.marksObtained / assignment.maxMarks) * 100)}%)</span>
                    </>
                  ) : assignment.status === 'submitted' ? (
                    <span className="marks-value">Awaiting Evaluation</span>
                  ) : (
                    <span className="marks-value">{assignment.maxMarks} Marks</span>
                  )}
                </div>
              </div>

              <div className="assignment-body">
                <div className="assignment-info-row">
                  <span className="info-label">Due Date:</span>
                  <span className="info-value">{new Date(assignment.dueDate).toLocaleDateString()} • {getDaysRemaining(assignment.dueDate)}</span>
                </div>
                <div className="assignment-info-row">
                  <span className="info-label">Status:</span>
                  <span className="info-value">
                    <span className="status-badge" style={{ backgroundColor: getStatusColor(assignment.status) + '20', color: getStatusColor(assignment.status) }}>
                      {assignment.status.charAt(0).toUpperCase() + assignment.status.slice(1)}
                    </span>
                  </span>
                </div>
              </div>

              <div className="assignment-actions">
                <button className="action-btn primary-btn">
                  {assignment.status === 'pending' ? 'Submit Assignment' : assignment.status === 'submitted' ? 'View Submission' : 'View Details'}
                </button>
                <button className="action-btn secondary-btn">Download Materials</button>
              </div>
            </div>
          ))}
        </div>

        {filteredAssignments.length === 0 && (
          <div className="no-results">
            <p>📭 No assignments found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Assignments;
