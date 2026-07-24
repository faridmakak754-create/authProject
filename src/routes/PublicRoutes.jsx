import React from 'react'
import { useAuthStore } from '../stores/authStore';
import { Navigate } from 'react-router-dom';

const PublicRoutes = ({children}) => {
 const { isAuthenticated } =useAuthStore();

 if (isAuthenticated) {
    return <Navigate to="/" replace />
 }
 return children;

};

export default PublicRoutes