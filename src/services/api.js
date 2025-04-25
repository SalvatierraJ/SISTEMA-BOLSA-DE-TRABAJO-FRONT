import axios from "axios";

const api = axios.create({
  baseURL:
    "http://sistema-bolsa-de-trabajo-backend.test/api/",
});

api.interceptors.request.use((config) => {
  const token ='eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwOi8vc2lzdGVtYS1ib2xzYS1kZS10cmFiYWpvLWJhY2tlbmQudGVzdC9hcGkvbG9naW4iLCJpYXQiOjE3NDU1OTEwNTMsImV4cCI6MTc0NTU5NDY1MywibmJmIjoxNzQ1NTkxMDUzLCJqdGkiOiJYc2laa3BnYTN3Qm9oQmE2Iiwic3ViIjoiMSIsInBydiI6IjU4NzA4NjNkNGE2MmQ3OTE0NDNmYWY5MzZmYzM2ODAzMWQxMTBjNGYifQ.doCY1S2AdJD3YYKmLPGW-_PBKqwW5UlpAWA_8arcY_Y';
  // localStorage.getItem("token")
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
