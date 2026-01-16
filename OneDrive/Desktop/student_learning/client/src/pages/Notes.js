import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import './Pages.css';

const Notes = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const allNotes = [
    { id: 1, title: 'Algebra Fundamentals', category: 'Mathematics', subject: 'Class 10 Math', pages: 24, author: 'Dr. Sharma', date: '2025-01-10' },
    { id: 2, title: 'Newton\'s Laws of Motion', category: 'Science', subject: 'Physics Class 11', pages: 18, author: 'Prof. Kumar', date: '2025-01-08' },
    { id: 3, title: 'Chemical Bonding Guide', category: 'Science', subject: 'Chemistry Class 12', pages: 32, author: 'Dr. Patel', date: '2025-01-05' },
    { id: 4, title: 'Shakespeare Literature', category: 'English', subject: 'English Literature', pages: 45, author: 'Ms. Verma', date: '2025-01-03' },
    { id: 5, title: 'Indian History Summary', category: 'Social Studies', subject: 'History & Civics', pages: 28, author: 'Prof. Singh', date: '2025-01-01' },
    { id: 6, title: 'Programming Basics', category: 'Technology', subject: 'Computer Science', pages: 36, author: 'Mr. Gupta', date: '2024-12-28' },
  ];

  const categories = ['all', 'Mathematics', 'Science', 'English', 'Social Studies', 'Technology'];
  const filteredNotes = allNotes.filter(note => selectedCategory === 'all' || note.category === selectedCategory);

  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="page-container">
        <div className="page-header">
          <h1>Study Notes</h1>
          <p>Download and access study materials for all subjects</p>
        </div>

        <div className="search-filter-section">
          <h3>Filter by Category</h3>
          <div className="category-filters">
            {categories.map(cat => (
              <button key={cat} className={`category-btn ${selectedCategory === cat ? 'active' : ''}`} onClick={() => setSelectedCategory(cat)}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="results-info"><p>Showing {filteredNotes.length} notes</p></div>

        <div className="content-list">
          {filteredNotes.map(note => (
            <div key={note.id} className="list-item">
              <span className="list-item-icon">📄</span>
              <div className="list-item-content">
                <h3>{note.title}</h3>
                <p>📚 {note.subject} • {note.pages} pages • By {note.author}</p>
              </div>
              <button className="list-item-action">Download PDF</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Notes;
