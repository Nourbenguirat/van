import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { selectIsAdmin } from '../../../redux/userSlice';

const ProtectedAdminRoute = ({ children }) => {
  const isAdmin = useSelector(selectIsAdmin);
  
  if (!isAdmin) {
    // Redirect to home page if not admin
    return <Navigate to="/" replace />;
  }
  
  return children;
};

export default ProtectedAdminRoute;