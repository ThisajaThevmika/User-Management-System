import React, { useState, useEffect } from 'react';
import API from '../services/api';

function Dashboard() {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState('');
    const [editingUserId, setEditingUserId] = useState(null);
    const [editForm, setEditForm] = useState({ name: '', email: '' });
    const [message, setMessage] = useState({ text: '', isError: false });

    // Automatically refreshes the table whenever you type in the search bar
    useEffect(() => {
        fetchUsers();
    }, [search]);

    const fetchUsers = async () => {
        try {
            const token = localStorage.getItem('token');

            // Send the request containing your JWT Authorization token safely
            const response = await API.get(`/users?search=${search}`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            // Set the state with the returned array
            setUsers(Array.isArray(response.data) ? response.data : []);
        } catch (err) {
            console.error("Fetch error details:", err);
            showNotification('Failed to download current user registry records.', true);
        }
    };

    const showNotification = (text, isError = false) => {
        setMessage({ text, isError });
        setTimeout(() => setMessage({ text: '', isError: false }), 4000);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you certain you want to remove this user account?')) return;
        try {
            const token = localStorage.getItem('token');
            await API.delete(`/users/${id}`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            showNotification('User profile deleted successfully.');
            fetchUsers(); // Refresh the table
        } catch (err) {
            showNotification('Failed to delete the selected account.', true);
        }
    };

    const startEdit = (user) => {
        setEditingUserId(user.id);
        // Supports backends returning either 'name' or 'username'
        setEditForm({
            name: user.name || user.username || '',
            email: user.email || ''
        });
    };

    const handleEditChange = (e) => {
        const { name, value } = e.target;
        setEditForm(prev => ({ ...prev, [name]: value }));
    };

    const handleSaveUpdate = async (id) => {
        if (!editForm.name.trim() || !editForm.email.trim()) {
            showNotification('Fields cannot be left blank.', true);
            return;
        }
        try {
            const token = localStorage.getItem('token');

            // Payload supports standard naming fields seamlessly
            const payload = {
                name: editForm.name,
                username: editForm.name,
                email: editForm.email
            };

            await API.put(`/users/${id}`, payload, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            showNotification('User updated successfully.');
            setEditingUserId(null);
            fetchUsers();
        } catch (err) {
            showNotification('Failed to update the user details.', true);
        }
    };

    // Style adjustments for a clean presentation
    const tableHeaderStyle = { padding: '12px', background: '#f4f6f9', borderBottom: '2px solid #e1e4e8', color: '#333', textAlign: 'left', fontWeight: '600' };
    const tableCellStyle = { padding: '12px', borderBottom: '1px solid #e1e4e8', color: '#444' };
    const actionBtnStyle = { marginRight: '8px', padding: '6px 12px', border: 'none', borderRadius: '4px', cursor: 'pointer', color: '#fff', fontWeight: '600' };

    return (
        <div style={{ background: '#fff', padding: '25px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2 style={{ color: '#2c3e50', fontSize: '22px' }}>Registered Users Management System</h2>
                <input
                    type="text"
                    placeholder="Search by name or email..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{ width: '280px', padding: '10px', borderRadius: '6px', border: '1px solid #ccc', outline: 'none' }}
                />
            </div>

            {message.text && (
                <div className={message.isError ? 'error' : 'success'} style={{ width: '100%', maxWidth: '100%' }}>
                    {message.text}
                </div>
            )}

            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
                <thead>
                <tr>
                    <th style={tableHeaderStyle}>ID</th>
                    <th style={tableHeaderStyle}>Name</th>
                    <th style={tableHeaderStyle}>Email Address</th>
                    <th style={tableHeaderStyle}>Actions</th>
                </tr>
                </thead>
                <tbody>
                {users.length > 0 ? (
                    users.map((user) => (
                        <tr key={user.id}>
                            <td style={tableCellStyle}>{user.id}</td>
                            <td style={tableCellStyle}>
                                {editingUserId === user.id ? (
                                    <input type="text" name="name" value={editForm.name} onChange={handleEditChange} style={{ padding: '4px 8px', width: '90%' }} />
                                ) : (
                                    user.name || user.username || 'N/A'
                                )}
                            </td>
                            <td style={tableCellStyle}>
                                {editingUserId === user.id ? (
                                    <input type="email" name="email" value={editForm.email} onChange={handleEditChange} style={{ padding: '4px 8px', width: '90%' }} />
                                ) : (
                                    user.email
                                )}
                            </td>
                            <td style={tableCellStyle}>
                                {editingUserId === user.id ? (
                                    <>
                                        <button onClick={() => handleSaveUpdate(user.id)} style={{ ...actionBtnStyle, background: '#2ecc71' }}>Save</button>
                                        <button onClick={() => setEditingUserId(null)} style={{ ...actionBtnStyle, background: '#95a5a6' }}>Cancel</button>
                                    </>
                                ) : (
                                    <>
                                        <button onClick={() => startEdit(user)} style={{ ...actionBtnStyle, background: '#3498db' }}>Edit</button>
                                        <button onClick={() => handleDelete(user.id)} style={{ ...actionBtnStyle, background: '#e74c3c' }}>Delete</button>
                                    </>
                                )}
                            </td>
                        </tr>
                    ))
                ) : (
                    <tr>
                        <td colSpan="4" style={{ padding: '20px', textAlign: 'center', color: '#7f8c8d' }}>No database records matched your search parameters.</td>
                    </tr>
                )}
                </tbody>
            </table>
        </div>
    );
}

export default Dashboard;