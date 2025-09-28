// /frontend/src/services/authService.js
import axios from 'axios';
import { apiClient } from './apiService';
const API_URL = 'http://localhost:8000/api';

const getUserProfile = () => {
  return apiClient.get('/auth/user/').then(response => response.data);
};

const login = (username, password) => {
  return axios.post(`${API_URL}/auth/login/`, {
    username,
    password,
  }).then(response => {
    if (response.data.key) {
      // Guardamos el token en el almacenamiento local del navegador
      localStorage.setItem('userToken', response.data.key);
    }
    return response.data;
  });
};

const logout = () => {
  // Borramos el token del almacenamiento local
  localStorage.removeItem('userToken');
};

const register = (username, email, password1, password2) => {
  return axios.post(`${API_URL}/auth/registration/`, {
    username,
    email,
    password1,
    password2,
  });
};

const authService = {
  login,
  logout,
register,
  getUserProfile,
};

export default authService;
export { getUserProfile };