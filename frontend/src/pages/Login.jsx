
import { useState } from 'react';
import api from '../services/api';
import './Login.css';

function Login({ onLogin }) {

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = async (e) => {

        e.preventDefault();
        setError('');

        try {

            const response = await api.post('/api/auth/login', {
                username: username,
                password: password
            });

            localStorage.setItem('token', response.data.token);

            onLogin();

        } catch (err) {

            setError('Invalid username or password');

        }
    };

    return (
        <div className="login-container">

            <div className="login-card">

                <h1>CampusFlow</h1>
                <p className="subtitle">Student Management System</p>

                <h2>Welcome Back</h2>
                <p className="description">Login to continue</p>

                <form onSubmit={handleLogin}>

                    <label>Username</label>
                    <input
                        type="text"
                        placeholder="Enter your username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />

                    <label>Password</label>
                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    {error && <p className="error-message">{error}</p>}

                    <button type="submit">Login</button>

                </form>

            </div>

        </div>
    );
}

export default Login;
