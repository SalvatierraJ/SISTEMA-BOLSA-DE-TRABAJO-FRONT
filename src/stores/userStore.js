import { defineStore } from 'pinia';
import { UserService } from '@/services/UserService';

export const useUserStore = defineStore('user', {
    state: () => ({
        users: [],
        currentUser: null,
        loading: false,
        error: null
    }),

    actions: {
        async fetchUsers() {
            this.loading = true;
            try {
                const response = await UserService.getUsers();
                this.users = response.data.users;
                this.error = null;
            } catch (error) {
                this.error = error.response?.data || 'Error fetching users';
                throw error;
            } finally {
                this.loading = false;
            }
        },

        async registerComplete(userData, studentData) {
            this.loading = true;
            try {
                // Step 1: Create user
                const userResponse = await UserService.registerUser(userData);
                
                // Step 2: Create student profile
                const completeStudentData = {
                    ...studentData,
                    userId: userResponse.data.user.id
                };
                
                const studentResponse = await UserService.createStudent(completeStudentData);
                
                this.error = null;
                return {
                    user: userResponse.data.user,
                    student: studentResponse.data.student
                };
            } catch (error) {
                this.error = error.response?.data || 'Registration failed';
                throw error;
            } finally {
                this.loading = false;
            }
        },

        async updateUser(id, userData) {
            this.loading = true;
            try {
                const response = await UserService.updateUser(id, userData);
                const index = this.users.findIndex(user => user.id === id);
                if (index !== -1) {
                    this.users[index] = response.data;
                }
                this.error = null;
                return response.data;
            } catch (error) {
                this.error = error.response?.data || 'Error updating user';
                throw error;
            } finally {
                this.loading = false;
            }
        },

        async deleteUser(id) {
            this.loading = true;
            try {
                await UserService.deleteUser(id);
                this.users = this.users.filter(user => user.id !== id);
                this.error = null;
            } catch (error) {
                this.error = error.response?.data || 'Error deleting user';
                throw error;
            } finally {
                this.loading = false;
            }
        },
        async fetchAllStudents() {
            this.loading = true;
            try {
                const response = await UserService.allStudents();
                this.users = response.data.students;
                return response.data.students;
            } catch (error) {
                this.error = error.response?.data || 'Error al obtener estudiantes';
                throw error;
            } finally {
                this.loading = false;
            }
        },

        async updateStudent(id, data) {
            this.loading = true;
            try {
                const response = await UserService.updateStudent(id, data);
                return response.data;
            } catch (error) {
                this.error = error.response?.data || 'Error al actualizar estudiante';
                throw error;
            } finally {
                this.loading = false;
            }
        },

        async deleteStudent(id) {
            this.loading = true;
            try {
                await UserService.deleteStudent(id);
                this.error = null;
            } catch (error) {
                this.error = error.response?.data || 'Error al eliminar estudiante';
                throw error;
            } finally {
                this.loading = false;
            }
        },

        async updateStudentCredentials(id, credentials) {
            this.loading = true;
            try {
                const response = await UserService.updateStudentCredentials(id, credentials);
                return response.data;
            } catch (error) {
                this.error = error.response?.data || 'Error al actualizar credenciales';
                throw error;
            } finally {
                this.loading = false;
            }
        },

        async fetchTelefonos() {
            try {
                const response = await UserService.getTelefonos();
                return response.data.telefonos;
            } catch (error) {
                this.error = error.response?.data || 'Error al obtener teléfonos';
                throw error;
            }
        },

        async fetchCarreras() {
            try {
                const response = await UserService.getCarreras();
                return response.data.carreras;
            } catch (error) {
                this.error = error.response?.data || 'Error al obtener carreras';
                throw error;
            }
        },

        async toggleAdministratorStatus(id) {
            try {
                const response = await UserService.toggleAdministratorStatus(id);
                return response.data;
            } catch (error) {
                this.error = error.response?.data || 'Error al cambiar estado de administrador';
                throw error;
            }
        },

        async updateUserAdministrator(id, data) {
            try {
                const response = await UserService.updateUserAdministrator(id, data);
                return response.data;
            } catch (error) {
                this.error = error.response?.data || 'Error al actualizar administrador';
                throw error;
            }
        },

        async createUserAdministrator(data) {
            try {
                const response = await UserService.createUserAdministrator(data);
                return response.data;
            } catch (error) {
                this.error = error.response?.data || 'Error al crear administrador';
                throw error;
            }
        },

        async updateAdministratorCredentials(id, data) {
            try {
                const response = await UserService.updateAdministratorCredentials(id, data);
                return response.data;
            } catch (error) {
                this.error = error.response?.data || 'Error al actualizar credenciales de administrador';
                throw error;
            }
        },
        async updateImageStudent(data) {
            try {
                const response = await UserService.updateImageStudent(data);
                return response.data;
            } catch (error) {
                this.error = error.response?.data || 'Error al actualizar imagen de estudiante';
                throw error;
            }
        },

    }
});