import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api/",
});

api.interceptors.request.use((config) => {
  const token =
    "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwOi8vMTI3LjAuMC4xOjgwMDAvYXBpL2xvZ2luIiwiaWF0IjoxNzQ1NTU3NzcyLCJleHAiOjE3NDU1NjEzNzIsIm5iZiI6MTc0NTU1Nzc3MiwianRpIjoiODhHNXBXMTBxVnBrVFB1bCIsInN1YiI6IjEiLCJwcnYiOiI1ODcwODYzZDRhNjJkNzkxNDQzZmFmOTM2ZmMzNjgwMzFkMTEwYzRmIn0.R4i-L4YyCRT6OwIAXQxl3un2ofanBGjujUp2Q3ojLTE";
  // localStorage.getItem("token")
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
