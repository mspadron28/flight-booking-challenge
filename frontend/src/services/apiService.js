// /frontend/src/services/apiService.js
import axios from 'axios';

// Crear una nueva instancia de axios con configuración personalizada
export const apiClient = axios.create({
  baseURL: 'http://localhost:8000/api/', 
  headers: {
    'Content-Type': 'application/json',
  },
});

// Imoplementar un interceptor para añadir el token de autenticación a cada solicitud
apiClient.interceptors.request.use(
  config => {
    const token = localStorage.getItem('userToken');
    if (token) {
      config.headers['Authorization'] = `Token ${token}`;
    }else {
        delete config.headers['Authorization'];
    }

    return config;
  },
  error => {
    return Promise.reject(error);
  }
);

// Funciones para interactuar con la API
export const getDestinations = () => {
  return apiClient.get('v1/destinations/');
};

export const getMyRequests = () => {
  return apiClient.get('v1/requests/');
};

export const createFlightRequest = (destinationId, travelDate) => {
  return apiClient.post('v1/requests/', {
    destination: destinationId,
    travel_date: travelDate,
  });
};

export const markAsReserved = (requestId) => {
  return apiClient.post(`v1/requests/${requestId}/reserve/`);
};