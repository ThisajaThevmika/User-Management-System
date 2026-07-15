import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';

function Register() {
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters long.');
            return;
        }

        try {
            await API.post('/register', formData);
            setSuccess('Registration successful! Redirecting to login page...');
            setTimeout(() => navigate('/'), 2000);
        } catch (err) {
            setError(err.response?.data?.error || 'Validation error check form parameters.');
        }
    };

    return (
        <div className="card">
            <h3>Register Account</h3>
            {error && <p className="error">{JSON.stringify(error)}</p>}
            {success && <p className="success">{success}</p>}
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Full Name" onChange={e => setFormData({...formData, name: e.target.value})} required />
                <input type="email" placeholder="Email Address" onChange={e => setFormData({...formData, email: e.target.value})} required />
                <input type="password" placeholder="Password (Min 6 characters)" onChange={e => setFormData({...formData, password: e.target.value})} required />
                <button type="submit">Submit Registration</button>
            </form>
        </div>
    );
}

export default Register;