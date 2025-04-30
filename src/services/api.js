import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000/api",
});

api.interceptors.request.use((config) => {
  const token =
    "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwOi8vMTI3LjAuMC4xOjgwMDAvYXBpL2xvZ2luIiwiaWF0IjoxNzQ2MDI1NzM0LCJleHAiOjE3NDYwMjkzMzQsIm5iZiI6MTc0NjAyNTczNCwianRpIjoick45b2tuUG9abHZwVG1GdiIsInN1YiI6IjExIiwicHJ2IjoiNTg3MDg2M2Q0YTYyZDc5MTQ0M2ZhZjkzNmZjMzY4MDMxZDExMGM0ZiJ9.M8tLVKvFh0n07pN8JBPG_PaoMBdKJGW7aFua3SJmQes";
  // localStorage.getItem("token")
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
});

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
