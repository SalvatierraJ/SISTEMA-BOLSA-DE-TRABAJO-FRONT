import axios from "axios";

const api = axios.create({
<<<<<<< HEAD
  baseURL: "http://localhost:8000/api",
});

api.interceptors.request.use((config) => {
  const token =
    "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwOi8vMTI3LjAuMC4xOjgwMDAvYXBpL2xvZ2luIiwiaWF0IjoxNzQ2MDIxODU5LCJleHAiOjE3NDYwMjU0NTksIm5iZiI6MTc0NjAyMTg1OSwianRpIjoidmxabEFYZm1tS1JuQTdQMiIsInN1YiI6IjExIiwicHJ2IjoiNTg3MDg2M2Q0YTYyZDc5MTQ0M2ZhZjkzNmZjMzY4MDMxZDExMGM0ZiJ9.qc9SxoZAPpHEM9ybQboedEMfDGeLxSg78u0mrNFYB9A";
  // localStorage.getItem("token")
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
=======
  baseURL: "http://127.0.0.1:8000/api/",
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
>>>>>>> 99d178f657600d791fae5bf10a2e06e2921dcb12
  }
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      if (error.response.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("Rol");
        window.location.href = "/";
      }
    }
    return Promise.reject(error);
  }
);

export default api;
