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
                this.users = response.data;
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
        }
    }
});