import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000/api",
});

api.interceptors.request.use((config) => {
  const token =
    "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwOi8vMTI3LjAuMC4xOjgwMDAvYXBpL2xvZ2luIiwiaWF0IjoxNzQ2MDIxODU5LCJleHAiOjE3NDYwMjU0NTksIm5iZiI6MTc0NjAyMTg1OSwianRpIjoidmxabEFYZm1tS1JuQTdQMiIsInN1YiI6IjExIiwicHJ2IjoiNTg3MDg2M2Q0YTYyZDc5MTQ0M2ZhZjkzNmZjMzY4MDMxZDExMGM0ZiJ9.qc9SxoZAPpHEM9ybQboedEMfDGeLxSg78u0mrNFYB9A";
  // localStorage.getItem("token")
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
