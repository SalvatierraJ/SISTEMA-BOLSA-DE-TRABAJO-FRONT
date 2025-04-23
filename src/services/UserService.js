import api from "./api";

const BASE_URL =
  "http://localhost/SISTEMA-BOLSA-DE-TRABAJO-BACKEND-develop/public/api";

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
  getStudents() {
    return api.get(`${BASE_URL}/students`);
  },

  // Métodos actualizados para eliminar headers manuales
  updateStudent(studentId, studentData) {
    return api.put(`${BASE_URL}/student/${studentId}`, studentData);
  },

  deleteStudent(studentId) {
    return api.delete(`${BASE_URL}/student/${studentId}`);
  },

  updateUserCredentials(userId, credentialsData) {
    return api.put(`${BASE_URL}/user-credentials/${userId}`, credentialsData);
  },
};
