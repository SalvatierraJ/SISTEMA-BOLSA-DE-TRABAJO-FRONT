import { defineStore } from 'pinia';
import api from '@/services/api'; // Usa tu instancia Axios configurada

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
                    password: clave,
                });
                if (!res.data.token || !res.data) {
                    throw new Error('No se recibió token');
                }
                this.token = res.data.token;
                this.user = res.data.user;
                localStorage.setItem('token', res.data.token);
                localStorage.setItem('rol', res.data.user.Rol);
                window.dispatchEvent(new Event('storage'))

                return true;
            } catch (err) {
                throw err.response?.data?.error || 'Error de login';
            }
        },

        async logout() {
            try {
                await api.post('/logout');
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
                const res = await api.get('/user'); // endpoint protegido
                this.user = res.data;
            } catch (err) {
                this.logout(); // token inválido
            }
        },
    },
});