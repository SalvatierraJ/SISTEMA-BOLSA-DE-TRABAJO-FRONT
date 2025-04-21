import api from './api';

const BASE_URL = 'http://localhost/SISTEMA-BOLSA-DE-TRABAJO-BACKEND-develop/public/api';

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
            Clave: credentials.Clave
        });
    },

    createStudent(studentData) {
        const token = localStorage.getItem('token');
        return api.post(`${BASE_URL}/student-create`, studentData, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
    },

    deleteUser(userId) {
        const token = localStorage.getItem('token');
        return api.delete(`${BASE_URL}/user/${userId}`, {  // Changed from users to user
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
    }
};