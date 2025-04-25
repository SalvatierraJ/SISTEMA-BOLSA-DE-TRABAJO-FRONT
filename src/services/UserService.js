import api from "./api";

const BASE_URL = "http://127.0.0.1:8000/api";

// Asegúrate de que el interceptor de API esté configurado para incluir el token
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
  }
);

export const UserService = {
  getUsers() {
    return api.get(`${BASE_URL}/users`);
  },

  registerUser(userData) {
    return api.post(`${BASE_URL}/register`, userData);
  },

  login(credentials) {
    return api.post(`${BASE_URL}/login`, {
      Usuario: credentials.Usuario,
      Clave: credentials.Clave,
    });
  },

  createStudent(studentData) {
    return api.post(`${BASE_URL}/student-create`, studentData);
  },

  deleteUser(userId) {
    return api.delete(`${BASE_URL}/user/${userId}`);
  },

  // Cambiado de getAllStudents a getStudents para mantener compatibilidad con users.vue
  allStudents() {
    return api.get(`${BASE_URL}/students`).catch((error) => {
      console.error("Error detallado:", {
        status: error.response?.status,
        data: error.response?.data,
        headers: error.response?.headers,
      });
      throw error;
    });
  },

  // Métodos actualizados para eliminar headers manuales
  updateStudent(studentId, studentData) {
    return api.put(`${BASE_URL}/student/${studentId}`, studentData);
  },

  deleteStudent(studentId) {
    return api.delete(`${BASE_URL}/student/${studentId}`);
  },

  updateUserCredentials(userId, credentialsData) {
    return api.put(`${BASE_URL}/user/${userId}`, credentialsData);
  },

  // Nuevo método para obtener teléfonos disponibles
  getTelefonos() {
    return api.get(`${BASE_URL}/telefonos`);
  },
};
