import React from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';

function DashboardLayout() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('email');
        navigate('/login');
    };

    return (
        <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'sans-serif' }}>
            {/* Sidebar Navigation */}
            <nav style={{ width: '240px', background: '#2c3e50', color: '#fff', padding: '20px' }}>
                <h3>Management System</h3>
                <ul style={{ listStyle: 'none', padding: 0, marginTop: '30px' }}>
                    <li style={{ margin: '15px 0' }}>
                        <Link to="/dashboard" style={{ color: '#fff', textDecoration: 'none', fontWeight: 'bold' }}>📊 Dashboard Home</Link>
                    </li>
                    <li style={{ margin: '15px 0' }}>
                        <Link to="/dashboard/users" style={{ color: '#fff', textDecoration: 'none', fontWeight: 'bold' }}>👥 Manage Users</Link>
                    </li>
                </ul>
                <button
                    onClick={handleLogout}
                    style={{ marginTop: '50px', width: '100%', padding: '10px', background: '#e74c3c', color: '#fff', border: 'none', cursor: 'pointer', borderRadius: '4px' }}
                >
                    Logout
                </button>
            </nav>

            {/* Main View Area */}
            <main style={{ flex: 1, padding: '30px', background: '#f8f9fa' }}>
                <Outlet />
            </main>
        </div>
    );
}

export default DashboardLayout;