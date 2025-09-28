// /frontend/src/context/AuthContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react';
import authService from '../services/authService';
import { getUserProfile } from '../services/authService';
// 1. Creamos el contexto
const AuthContext = createContext(null);

// 2. Creamos el Proveedor del contexto
export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);

   useEffect(() => {
    const storedToken = localStorage.getItem('userToken');
    if (storedToken) {
      setToken(storedToken);
      // Si hay token, pedimos los datos del usuario
      getUserProfile().then(userData => {
        setUser(userData);
      });
    }
  }, []);

   const login = async (username, password) => {
    const data = await authService.login(username, password);
    setToken(data.key);
    // Después de login, pedimos los datos del usuario
    const userData = await getUserProfile();
    setUser(userData);
    return data;
  };

  const logout = () => {
    authService.logout();
    setToken(null);
    setUser(null);
  };

  // El valor que compartiremos con toda la app
  const value = {
    token,
    user,
    isLoggedIn: !!token,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// 3. Creamos un "hook" personalizado para usar el contexto fácilmente
export const useAuth = () => {
  return useContext(AuthContext);
};