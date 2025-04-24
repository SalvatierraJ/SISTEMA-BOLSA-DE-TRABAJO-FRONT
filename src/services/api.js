import axios from "axios";

const api = axios.create({
  baseURL: "http://sistema-bolsa-de-trabajo-backend.test/api/",
});

api.interceptors.request.use((config) => {
  const token =
    "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwOi8vc2lzdGVtYS1ib2xzYS1kZS10cmFiYWpvLWJhY2tlbmQudGVzdC9hcGkvbG9naW4iLCJpYXQiOjE3NDU1MDY2ODEsImV4cCI6MTc0NTUxMDI4MSwibmJmIjoxNzQ1NTA2NjgxLCJqdGkiOiJvWU9tdVhOS3I1bGRycUVqIiwic3ViIjoiMSIsInBydiI6IjU4NzA4NjNkNGE2MmQ3OTE0NDNmYWY5MzZmYzM2ODAzMWQxMTBjNGYifQ.jsrg4AI5W9wnDx4oM0YlhJjPblGKGWMryqK3YItCcrQ";
  // localStorage.getItem("token")
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
