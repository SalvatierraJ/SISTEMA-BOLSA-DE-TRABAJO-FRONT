import api from "./api";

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
    return api.get("/users");
  },

  registerUser(userData) {
    return api.post("/register", userData);
  },

  login(credentials) {
    return api.post("/login", {
      Usuario: credentials.Usuario,
      Clave: credentials.Clave,
    });
  },

  createStudent(studentData) {
    return api.post("/student-create", studentData);
  },

  deleteUser(userId) {
    return api.delete(`/user/${userId}`);
  },

  allStudents() {
    return api.get("/students").catch((error) => {
      console.error("Error detallado:", {
        status: error.response?.status,
        data: error.response?.data,
        headers: error.response?.headers,
      });
      throw error;
    });
  },

  updateStudent(studentId, studentData) {
    return api.put(`/student/${studentId}`, studentData);
  },

  deleteStudent(studentId) {
    return api.delete(`/student/${studentId}`);
  },

  updateStudentCredentials(studentId, credentialsData) {
    return api.put(`/student/${studentId}/user`, credentialsData);
  },

  getTelefonos() {
    return api.get("/telefonos");
  },

  getCarreras() {
    return api.get("/carreras");
  },
};
