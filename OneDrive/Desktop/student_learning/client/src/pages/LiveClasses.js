import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import './Pages.css';

const LiveClasses = () => {
  const [filterStatus, setFilterStatus] = useState('all');

  const allClasses = [
    { id: 1, name: 'Calculus Fundamentals', instructor: 'Prof. Singh', time: '2:00 PM', date: 'Today', status: 'live', students: 45, duration: '60 mins' },
    { id: 2, name: 'Organic Chemistry Lab', instructor: 'Dr. Gupta', time: '4:30 PM', date: 'Today', status: 'upcoming', students: 32, duration: '90 mins' },
    { id: 3, name: 'Quantum Mechanics', instructor: 'Prof. Verma', time: '6:00 PM', date: 'Today', status: 'upcoming', students: 28, duration: '75 mins' },
    { id: 4, name: 'Biology Classification', instructor: 'Dr. Nair', time: '3:00 PM', date: 'Tomorrow', status: 'upcoming', students: 38, duration: '60 mins' },
    { id: 5, name: 'English Grammar Session', instructor: 'Ms. Patel', time: '10:00 AM', date: 'Tomorrow', status: 'upcoming', students: 42, duration: '50 mins' },
    { id: 6, name: 'History Q&A', instructor: 'Prof. Singh', time: '5:00 PM', date: 'Tomorrow', status: 'upcoming', students: 25, duration: '45 mins' },
  ];

  const filteredClasses = allClasses.filter(cls => {
    if (filterStatus === 'all') return true;
    return cls.status === filterStatus;
  });

  return (
    <div className="page-wrapper">
      <Navbar />
      
      <div className="page-container">
        {/* Page Header */}
        <div className="page-header">
          <h1>Live Classes</h1>
          <p>Join ongoing or upcoming live classes and interact with instructors</p>
        </div>

        {/* Filter Section */}
        <div className="filter-section-inline">
          <h3>Filter by Status</h3>
          <div className="filter-buttons">
            <button className={`filter-btn ${filterStatus === 'all' ? 'active' : ''}`} onClick={() => setFilterStatus('all')}>
              All Classes
            </button>
            <button className={`filter-btn ${filterStatus === 'live' ? 'active' : ''}`} onClick={() => setFilterStatus('live')}>
              🔴 Live Now
            </button>
            <button className={`filter-btn ${filterStatus === 'upcoming' ? 'active' : ''}`} onClick={() => setFilterStatus('upcoming')}>
              ⏰ Upcoming
            </button>
          </div>
        </div>

        {/* Results Count */}
        <div className="results-info">
          <p>Showing {filteredClasses.length} class{filteredClasses.length !== 1 ? 'es' : ''}</p>
        </div>

        {/* Classes Grid */}
        <div className="live-classes-grid">
          {filteredClasses.map((cls) => (
            <div key={cls.id} className="live-class-card">
              <div className="live-class-header">
                {cls.status === 'live' && <div className="live-badge">🔴 LIVE</div>}
                {cls.status === 'upcoming' && <div className="upcoming-badge">⏰ UPCOMING</div>}
              </div>

              <div className="live-class-content">
                <h3>{cls.name}</h3>
                <p className="instructor">👨‍🏫 {cls.instructor}</p>

                <div className="class-meta-info">
                  <span className="meta">📅 {cls.date}</span>
                  <span className="meta">🕐 {cls.time}</span>
                </div>

                <div className="class-meta-info">
                  <span className="meta">👥 {cls.students} students</span>
                  <span className="meta">⏱️ {cls.duration}</span>
                </div>
              </div>

              <button className={`join-class-btn ${cls.status === 'live' ? 'live-btn' : 'upcoming-btn'}`}>
                {cls.status === 'live' ? '▶ Join Live' : '🔔 Set Reminder'}
              </button>
            </div>
          ))}
        </div>

        {filteredClasses.length === 0 && (
          <div className="no-results">
            <p>📭 No classes found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LiveClasses;
