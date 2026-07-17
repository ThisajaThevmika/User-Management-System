import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../services/api';

function Register() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        setError('');

        // Form Validation Rules
        if (!name.trim()) {
            setError('Name field cannot be empty.');
            return;
        }
        if (password.length < 6) {
            setError('Password must be at least 6 characters long.');
            return;
        }
        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        try {
            await API.post('/register', { name, email, password });

            // Redirect to login with a state flag to show success message
            navigate('/login', { state: { message: 'Successfully registered! Please log in.' } });
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed. Email might already be in use.');
        }
    };

    return (
        <div className="card">
            <h3>Create Account</h3>
            {error && <div className="error">{error}</div>}
            <form onSubmit={handleRegister}>
                <input
                    type="text"
                    placeholder="Full Name"
                    onChange={e => setName(e.target.value)}
                    required
                />
                <input
                    type="email"
                    placeholder="Email Address"
                    onChange={e => setEmail(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Password (min 6 chars)"
                    onChange={e => setPassword(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Confirm Password"
                    onChange={e => setConfirmPassword(e.target.value)}
                    required
                />
                <button type="submit">Register</button>
            </form>
            <div className="link-text">
                Already have an account? <Link to="/login">Login here</Link>
            </div>
        </div>
    );
}

export default Register;