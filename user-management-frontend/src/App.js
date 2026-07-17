import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import DashboardLayout from './pages/DashboardLayout';
import DashboardHome from './pages/DashboardHome';
import UserList from './pages/Dashboard';

function App() {
    // Style wrapper to center the Login and Register cards perfectly on the gradient background
    const authScreenStyles = {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        width: '100vw'
    };

    return (
        <Router>
            <Routes>
                {/* Public Authentication Routes centered neatly */}
                <Route
                    path="/login"
                    element={<div style={authScreenStyles}><Login /></div>}
                />
                <Route
                    path="/register"
                    element={<div style={authScreenStyles}><Register /></div>}
                />

                {/* Protected Multi-Page Dashboard Workspace Layout */}
                <Route path="/dashboard" element={<DashboardLayout />}>
                    <Route index element={<DashboardHome />} />
                    <Route path="users" element={<UserList />} />
                </Route>

                {/* Fallback routing mechanism */}
                <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
        </Router>
    );
}

export default App;