import axios from "axios";

const api = axios.create({
  baseURL: "http://SISTEMA-BOLSA-DE-TRABAJO-BACKEND.test/api"
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
