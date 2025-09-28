// /frontend/src/pages/LoginPage.jsx
import React, { useState } from 'react';

import { useAuth } from '../context/AuthContext';

function LoginPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const { login } = useAuth();

    const handleLogin = async (e) => {
        e.preventDefault(); // Evita que el formulario recargue la página
        setMessage('');
        try {
            await login(username, password); // Por ahora, solo recargamos la página
        } catch (error) {
            const errorMessage = error.response?.data?.non_field_errors?.[0] || 'Error al iniciar sesión';
            console.error('Error de login:', errorMessage);
            setMessage(errorMessage);
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <h2 className="login-title">Iniciar Sesión</h2>
                <form onSubmit={handleLogin} className="login-form">
                    <div className="form-group">
                        <label htmlFor="username" className="form-label">Usuario:</label>
                        <input
                            type="text"
                            id="username"
                            className="form-input"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="password" className="form-label">Contraseña:</label>
                        <input
                            type="password"
                            id="password"
                            className="form-input"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="btn-primary">Login</button>
                </form>
                {message && <p className="error-message">{message}</p>}
            </div>
        </div>
    );
}

export default LoginPage;