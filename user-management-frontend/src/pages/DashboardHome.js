import React from 'react';

function DashboardHome() {
    const userEmail = localStorage.getItem('email');

    return (
        <div>
            <h2>Welcome to the Control Panel</h2>
            <p style={{ color: '#7f8c8d' }}>Logged in as: <strong>{userEmail}</strong></p>

            {/* Overview Cards */}
            <div style={{ display: 'flex', gap: '20px', marginTop: '30px' }}>
                <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', flex: 1 }}>
                    <h4>System Status</h4>
                    <p style={{ color: '#2ecc71', fontWeight: 'bold' }}>● Operational</p>
                </div>
                <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', flex: 1 }}>
                    <h4>Quick Actions</h4>
                    <p style={{ fontSize: '14px', color: '#7f8c8d' }}>Use the sidebar panel to search, update, or remove registered accounts.</p>
                </div>
            </div>
        </div>
    );
}

export default DashboardHome;