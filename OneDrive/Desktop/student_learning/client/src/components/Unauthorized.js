import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Unauthorized = () => {
  const { isAuthenticated } = useContext(AuthContext);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div style={{ textAlign: 'center', padding: '50px', minHeight: '100vh' }}>
      <h1>Access Denied</h1>
      <p>You don't have permission to access this page.</p>
      <a href="/dashboard">Go back to dashboard</a>
    </div>
  );
};

export default Unauthorized;
