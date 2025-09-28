// /frontend/src/App.jsx
import React, { useState } from 'react';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import OperatorDashboardPage from './pages/OperatorDashboardPage';
import { useAuth } from './context/AuthContext';
import './index.css';

function App() {
  const { isLoggedIn, user, logout } = useAuth();
  const [isRegistering, setIsRegistering] = useState(false);

  const renderDashboard = () => {
    if (user && (user.is_staff || user.is_superuser)) {
      return <OperatorDashboardPage />;
    }
    return <DashboardPage />;
  };

  // Componente para las formas de autenticación, ahora dentro de una tarjeta
  const AuthForms = () => (
    <div className="auth-layout">
      <div className="card">
        {isRegistering ? (
          <RegisterPage />
        ) : (
          <LoginPage />
        )}
        <div className="auth-toggle">
          <button onClick={() => setIsRegistering(!isRegistering)}>
            {isRegistering
              ? '¿Ya tienes una cuenta? Inicia sesión'
              : '¿No tienes cuenta? Regístrate'}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    // Usamos un Fragment (<>) para devolver múltiples elementos de nivel superior
    <>
      <header className="app-header">
        <h1 className="app-header__title">Plataforma de Vuelos</h1>
        {isLoggedIn && (
          <div className="app-header__user-info">
            <span>Hola, {user ? user.username : '...'}</span>
            <button className="btn btn--secondary" onClick={logout}>
              Cerrar Sesión
            </button>
          </div>
        )}
      </header>

      <main className="app-main">
        {isLoggedIn ? renderDashboard() : <AuthForms />}
      </main>
    </>
  );
}

export default App;