import React, { useEffect, useState } from 'react';
import API from '../services/api';

function Dashboard() {
    const [users, setUsers] = useState([]);
    const [editingUser, setEditingUser] = useState(null);
    const [editForm, setEditForm] = useState({ name: '', email: '' });

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const res = await API.get('/users');
            setUsers(res.data);
        } catch (err) {
            console.error("Failed fetching user accounts database list", err);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to permanently delete this user profile?")) {
            try {
                await API.delete(`/users/${id}`);
                fetchUsers();
            } catch (err) {
                alert("Error processing deletion sequence.");
            }
        }
    };

    const startEdit = (user) => {
        setEditingUser(user.id);
        setEditForm({ name: user.name, email: user.email });
    };

    const handleUpdate = async (id) => {
        try {
            await API.put(`/users/${id}`, editForm);
            setEditingUser(null);
            fetchUsers();
        } catch (err) {
            alert("Failed saving modified details.");
        }
    };

    return (
        <div>
            <h3>Registered Users Management System</h3>
            <table>
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email Address</th>
                    <th>Actions</th>
                </tr>
                </thead>
                <tbody>
                {users.map(u => (
                    <tr key={u.id}>
                        <td>{u.id}</td>
                        <td>
                            {editingUser === u.id ? (
                                <input value={editForm.name} onChange={e => setEditForm({...editForm, name: e.target.value})} />
                            ) : (
                                u.name
                            )}
                        </td>
                        <td>
                            {editingUser === u.id ? (
                                <input value={editForm.email} onChange={e => setEditForm({...editForm, email: e.target.value})} />
                            ) : (
                                u.email
                            )}
                        </td>
                        <td>
                            {editingUser === u.id ? (
                                <>
                                    <button onClick={() => handleUpdate(u.id)}>Save Changes</button>
                                    <button onClick={() => setEditingUser(null)}>Cancel</button>
                                </>
                            ) : (
                                <>
                                    <button onClick={() => startEdit(u)}>Edit</button>
                                    <button className="btn-delete" onClick={() => handleDelete(u.id)}>Delete</button>
                                </>
                            )}
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}

export default Dashboard;