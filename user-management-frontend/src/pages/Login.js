import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import API from '../services/api';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const location = useLocation();

    // Catch success strings forwarded from the registration route
    const successMessage = location.state?.message;

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const response = await API.post('/login', { email, password });

            localStorage.setItem('token', response.data.token);
            localStorage.setItem('email', email);

            navigate('/dashboard');
        } catch (err) {
            setError('Invalid email or password credentials.');
        }
    };

    return (
        <div className="card">
            <h3>Account Login</h3>
            {error && <div className="error">{error}</div>}
            {successMessage && !error && <div className="success">{successMessage}</div>}
            <form onSubmit={handleLogin}>
                <input type="email" placeholder="Email Address" onChange={e => setEmail(e.target.value)} required />
                <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} required />
                <button type="submit">Login</button>
            </form>
            <div className="link-text">
                Don't have an account? <Link to="/register">Register here</Link>
            </div>
        </div>
    );
}

export default Login;