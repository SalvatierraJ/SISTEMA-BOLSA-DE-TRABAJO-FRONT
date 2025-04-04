import axios from 'axios';

const api = axios.create({
  baseURL: 'http://sistema-bolsa-de-trabajo-backend.test/api', // Cambia a la URL del backend
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Interceptor para agregar token JWT si existe
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token'); 
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;