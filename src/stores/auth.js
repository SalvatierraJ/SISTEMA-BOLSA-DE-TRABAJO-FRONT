import { defineStore } from 'pinia';
import api from '@/services/api';

export const useAuthStore = defineStore('auth', {
    state: () => ({
        token: localStorage.getItem('token') || null,
        user: null,
    }),

    actions: {
        async login(usuario, clave) {
            try {
                const res = await api.post('/login', {
                    Usuario: usuario,
                    Clave: clave,
                });
                this.token = res.data.token;
                localStorage.setItem('token', res.data.token);

                return true;
            } catch (err) {
                throw err.response?.data?.error || 'Error de login';
            }
        },

        async logout() {
            try {
                await api.post('/logout');
                router.push('/');
            } catch (e) {
                console.warn('No se pudo invalidar el token en el backend');
            } finally {
                this.token = null;
                this.user = null;
                localStorage.removeItem('token');
            }
        },

        async fetchUser() {
            if (!this.token) return;
            try {
                const res = await api.get('/user'); 
                this.user = res.data;
                return this.user;
            } catch (err) {
                this.logout(); 
            }
        },
    },
});