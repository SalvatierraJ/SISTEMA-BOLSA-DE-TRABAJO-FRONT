import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api/",
});

api.interceptors.request.use((config) => {
  const token =
    "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwOi8vMTI3LjAuMC4xOjgwMDAvYXBpL2xvZ2luIiwiaWF0IjoxNzQ2MDEyNDQ5LCJleHAiOjE3NDYwMTYwNDksIm5iZiI6MTc0NjAxMjQ0OSwianRpIjoicHdwZ3ZjUmJpb3VDVmxzcyIsInN1YiI6IjEiLCJwcnYiOiI1ODcwODYzZDRhNjJkNzkxNDQzZmFmOTM2ZmMzNjgwMzFkMTEwYzRmIn0.LfOGvqqogxndyb58gTe1k8ex2Tw-EYrCSsNFFJ1anvA";
  // localStorage.getItem("token")
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
