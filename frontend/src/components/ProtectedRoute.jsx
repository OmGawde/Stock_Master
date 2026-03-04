import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = () => {
    const { user } = useAuth();

    // If loading or checking auth state, we could show a spinner here

    return user ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
