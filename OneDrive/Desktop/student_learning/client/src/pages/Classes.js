import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import './Pages.css';

const Classes = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const allClasses = [
    { id: 1, name: 'Mathematics - Class 10', instructor: 'Dr. Sharma', category: 'Mathematics', students: 45, rating: 4.8, price: 'Free', image: '📐' },
    { id: 2, name: 'Physics - Class 12', instructor: 'Prof. Kumar', category: 'Science', students: 38, rating: 4.7, price: 'Free', image: '⚛️' },
    { id: 3, name: 'Chemistry - Class 11', instructor: 'Dr. Patel', category: 'Science', students: 52, rating: 4.9, price: '₹499', image: '🧪' },
    { id: 4, name: 'English Literature', instructor: 'Ms. Verma', category: 'English', students: 35, rating: 4.6, price: 'Free', image: '📚' },
    { id: 5, name: 'History & Civics', instructor: 'Prof. Singh', category: 'Social Studies', students: 42, rating: 4.5, price: '₹299', image: '📜' },
    { id: 6, name: 'Computer Science', instructor: 'Mr. Gupta', category: 'Technology', students: 58, rating: 4.9, price: 'Free', image: '💻' },
    { id: 7, name: 'Biology - Advanced', instructor: 'Dr. Nair', category: 'Science', students: 28, rating: 4.8, price: '₹599', image: '🔬' },
    { id: 8, name: 'Hindi Grammar', instructor: 'Ms. Mishra', category: 'Hindi', students: 40, rating: 4.7, price: 'Free', image: '🌐' },
  ];

  const categories = ['all', 'Mathematics', 'Science', 'English', 'Social Studies', 'Technology', 'Hindi'];

  const filteredClasses = allClasses.filter((cls) => {
    const matchesSearch = cls.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          cls.instructor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || cls.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="page-wrapper">
      <Navbar />
      
      <div className="page-container">
        {/* Page Header */}
        <div className="page-header">
          <h1>Browse Classes</h1>
          <p>Explore thousands of classes and start learning today</p>
        </div>

        {/* Search and Filter Section */}
        <div className="search-filter-section">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search classes, instructors..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="filter-section">
            <h3>Categories</h3>
            <div className="category-filters">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="results-info">
          <p>Showing {filteredClasses.length} classes</p>
        </div>

        {/* Classes Grid */}
        <div className="classes-display-grid">
          {filteredClasses.map((cls) => (
            <div key={cls.id} className="class-display-card">
              <div className="class-image-placeholder">{cls.image}</div>
              <div className="class-content">
                <h3>{cls.name}</h3>
                <p className="instructor-name">👨‍🏫 {cls.instructor}</p>
                <div className="class-meta">
                  <span className="meta-item">👥 {cls.students} students</span>
                  <span className="meta-item">⭐ {cls.rating}</span>
                </div>
                <div className="class-footer">
                  <span className="price">{cls.price}</span>
                  <button className="enroll-btn">Enroll Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredClasses.length === 0 && (
          <div className="no-results">
            <p>📭 No classes found matching your search</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Classes;
