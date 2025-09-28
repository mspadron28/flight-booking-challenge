import React, { useState } from 'react';
import authService from '../services/authService';

const RegisterPage = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password1, setPassword1] = useState('');
  const [password2, setPassword2] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    if (password1 !== password2) {
      setError("Las contraseñas no coinciden.");
      return;
    }
    try {
      await authService.register(username, email, password1, password2);
      setMessage("¡Registro exitoso! Ahora puedes iniciar sesión.");
    } catch (err) {
      console.error("Error en el registro:", err);
      let errorMessage = "Ocurrió un error durante el registro.";
      if (err.response && err.response.data) {
        const errorData = err.response.data;
        const firstErrorKey = Object.keys(errorData)[0];
        errorMessage = `${firstErrorKey}: ${errorData[firstErrorKey][0]}`;
      }
      setError(errorMessage);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Crear una Cuenta</h2>
        <form onSubmit={handleRegister} className="login-form">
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
            <label htmlFor="email" className="form-label">Email:</label>
            <input
              type="email"
              id="email"
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password1" className="form-label">Contraseña:</label>
            <input
              type="password"
              id="password1"
              className="form-input"
              value={password1}
              onChange={(e) => setPassword1(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password2" className="form-label">Confirmar Contraseña:</label>
            <input
              type="password"
              id="password2"
              className="form-input"
              value={password2}
              onChange={(e) => setPassword2(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn-primary">Registrarse</button>
        </form>
        {message && <p className="success-message">{message}</p>}
        {error && <p className="error-message">{error}</p>}
      </div>
    </div>
  );
};

export default RegisterPage;