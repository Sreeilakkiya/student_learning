import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Landing from './components/Landing';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';
import Unauthorized from './components/Unauthorized';
import Assignments from './pages/Assignments';
import Notes from './pages/Notes';
import Progress from './pages/Progress';
import Classes from './pages/Classes';
import LiveClasses from './pages/LiveClasses';
import TeacherDashboard from './components/TeacherDashboard';
import TeacherSidebar from './components/TeacherSidebar';
import StudentDashboard from './components/StudentDashboard';
import StudentNav from './components/StudentNav';
import Chatbot from './components/Chatbot';
import './App.css';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Landing & Auth Routes */}
          <Route path="/" element={<Landing />} />
          <Route path="/teacher-login" element={<Login role="teacher" />} />
          <Route path="/student-login" element={<Login role="student" />} />
          <Route path="/register" element={<Register />} />
          <Route path="/unauthorized" element={<Unauthorized />} />

          {/* Teacher Routes */}
          <Route
            path="/teacher-dashboard"
            element={
              <ProtectedRoute requiredRole={['teacher']}>
                <div className="app-layout teacher-layout">
                  <TeacherSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
                  <main className="main-content">
                    <button 
                      className="sidebar-toggle"
                      onClick={() => setSidebarOpen(!sidebarOpen)}
                    >
                      ☰
                    </button>
                    <TeacherDashboard />
                  </main>
                </div>
              </ProtectedRoute>
            }
          />

          {/* Student Routes */}
          <Route
            path="/student-dashboard"
            element={
              <ProtectedRoute requiredRole={['student']}>
                <div className="app-layout student-layout">
                  <main className="main-content">
                    <StudentDashboard />
                  </main>
                  <StudentNav />
                  <Chatbot />
                </div>
              </ProtectedRoute>
            }
          />

          {/* Shared Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/classes"
            element={
              <ProtectedRoute>
                <Classes />
              </ProtectedRoute>
            }
          />

          <Route
            path="/live-classes"
            element={
              <ProtectedRoute>
                <LiveClasses />
              </ProtectedRoute>
            }
          />

          <Route
            path="/assignments"
            element={
              <ProtectedRoute requiredRole={['student', 'teacher', 'admin']}>
                <Assignments />
              </ProtectedRoute>
            }
          />

          <Route
            path="/notes"
            element={
              <ProtectedRoute requiredRole={['student', 'teacher', 'admin']}>
                <Notes />
              </ProtectedRoute>
            }
          />

          <Route
            path="/progress"
            element={
              <ProtectedRoute requiredRole={['student']}>
                <Progress />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
